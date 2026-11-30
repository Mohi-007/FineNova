import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem } from '../types';
import { useAuth } from './AuthContext';

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItemsCount: number;
  subtotal: number;
  deliveryFee: number;
  taxAmount: number;
  discount: number;
  couponCode: string;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  grandTotal: number;
  isWholesaleCart: boolean;
  moqErrors: { [productId: string]: string };
  hasMoqViolations: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'fine_nova_cart_items';
const COUPON_STORAGE_KEY = 'fine_nova_active_coupon';

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isDealerApproved } = useAuth();
  const [items, setItems] = useState<CartItem[]>([]);
  const [couponCode, setCouponCode] = useState<string>('');
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [flatDiscount, setFlatDiscount] = useState<number>(0);

  // Load from storage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        setItems(JSON.parse(saved));
      }
      const savedCoupon = localStorage.getItem(COUPON_STORAGE_KEY);
      if (savedCoupon) {
        setCouponCode(savedCoupon);
        if (savedCoupon === 'FINENOVA10') setDiscountPercent(10);
        if (savedCoupon === 'WELCOME500') setFlatDiscount(500);
      }
    } catch (e) {
      console.error('Failed to parse cart items', e);
    }
  }, []);

  // Update item price whenever dealer approval status changes
  useEffect(() => {
    setItems(prevItems =>
      prevItems.map(item => {
        const unitPrice = isDealerApproved ? item.product.wholesalePrice : item.product.retailPrice;
        return {
          ...item,
          pricePerUnit: unitPrice,
          isWholesale: isDealerApproved,
          // If dealer is approved and quantity is below MOQ, bump to MOQ
          quantity: isDealerApproved && item.quantity < item.product.dealerMoq
            ? item.product.dealerMoq
            : item.quantity
        };
      })
    );
  }, [isDealerApproved]);

  // Persist to storage
  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addToCart = (product: Product, quantityToAdd = 1) => {
    setItems(prev => {
      const existing = prev.find(i => i.product.id === product.id);
      const isWholesale = isDealerApproved;
      const unitPrice = isWholesale ? product.wholesalePrice : product.retailPrice;

      if (existing) {
        const newQty = existing.quantity + quantityToAdd;
        return prev.map(i =>
          i.product.id === product.id ? { ...i, quantity: newQty } : i
        );
      } else {
        // Initial quantity respects MOQ if dealer
        const initialQty = isWholesale ? Math.max(quantityToAdd, product.dealerMoq) : quantityToAdd;
        return [
          ...prev,
          {
            product,
            quantity: initialQty,
            pricePerUnit: unitPrice,
            isWholesale,
          }
        ];
      }
    });
  };

  const removeFromCart = (productId: string) => {
    setItems(prev => prev.filter(i => i.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setItems(prev =>
      prev.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
    localStorage.removeItem(CART_STORAGE_KEY);
    removeCoupon();
  };

  const applyCoupon = (code: string) => {
    const clean = code.trim().toUpperCase();
    if (clean === 'FINENOVA10') {
      setCouponCode(clean);
      setDiscountPercent(10);
      setFlatDiscount(0);
      localStorage.setItem(COUPON_STORAGE_KEY, clean);
      return { success: true, message: '10% discount applied successfully!' };
    } else if (clean === 'WELCOME500') {
      setCouponCode(clean);
      setFlatDiscount(500);
      setDiscountPercent(0);
      localStorage.setItem(COUPON_STORAGE_KEY, clean);
      return { success: true, message: '₹500 flat discount applied!' };
    } else if (clean === 'DEALEREXTRA5' && isDealerApproved) {
      setCouponCode(clean);
      setDiscountPercent(5);
      setFlatDiscount(0);
      localStorage.setItem(COUPON_STORAGE_KEY, clean);
      return { success: true, message: '5% extra bulk order discount applied!' };
    }
    return { success: false, message: 'Invalid or expired coupon code. Try FINENOVA10 or WELCOME500' };
  };

  const removeCoupon = () => {
    setCouponCode('');
    setDiscountPercent(0);
    setFlatDiscount(0);
    localStorage.removeItem(COUPON_STORAGE_KEY);
  };

  const totalItemsCount = items.reduce((acc, item) => acc + item.quantity, 0);

  const subtotal = items.reduce((acc, item) => acc + item.pricePerUnit * item.quantity, 0);

  // Delivery fee: Free for dealers or retail orders > ₹999, else ₹99
  const deliveryFee = isDealerApproved || subtotal >= 999 || items.length === 0 ? 0 : 99;

  // Calculate discount
  let discount = 0;
  if (discountPercent > 0) {
    discount = Math.round((subtotal * discountPercent) / 100);
  } else if (flatDiscount > 0) {
    discount = Math.min(flatDiscount, subtotal);
  }

  // 18% GST calculation (Goods & Services Tax)
  const taxableAmount = Math.max(0, subtotal - discount);
  const taxAmount = Math.round(taxableAmount * 0.18 * 100) / 100;

  const grandTotal = Math.max(0, taxableAmount + deliveryFee);

  // MOQ violations check for dealers
  const moqErrors: { [productId: string]: string } = {};
  if (isDealerApproved) {
    items.forEach(item => {
      if (item.quantity < item.product.dealerMoq) {
        moqErrors[item.product.id] = `Wholesale MOQ is ${item.product.dealerMoq} units (Current: ${item.quantity})`;
      }
    });
  }

  const hasMoqViolations = Object.keys(moqErrors).length > 0;

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItemsCount,
        subtotal,
        deliveryFee,
        taxAmount,
        discount,
        couponCode,
        applyCoupon,
        removeCoupon,
        grandTotal,
        isWholesaleCart: isDealerApproved,
        moqErrors,
        hasMoqViolations,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
