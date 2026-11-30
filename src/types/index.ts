export type ProductCategory = 
  | 'purifiers' 
  | 'dispensers' 
  | 'pumps' 
  | 'filters' 
  | 'spares';

export type UserRole = 'customer' | 'dealer' | 'admin';

export type DealerStatus = 'pending' | 'approved' | 'rejected';

export interface UserProfile {
  id: string;
  email: string;
  displayName: string;
  role: UserRole;
  phone?: string;
  avatarUrl?: string;
  dealerStatus?: DealerStatus;
  dealerBusinessName?: string;
  dealerGstin?: string;
  dealerCity?: string;
  dealerAddress?: string;
  referralCode?: string;
  referredBy?: string;
  referralEarnings?: number;
  savedAddresses?: Address[];
  createdAt: string;
}

export interface Address {
  id: string;
  name: string;
  phone: string;
  street: string;
  landmark?: string;
  city: string;
  state: string;
  pincode: string;
  lat?: number;
  lng?: number;
  isDefault?: boolean;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: ProductCategory;
  description: string;
  features: string[];
  images: string[];
  retailPrice: number;
  wholesalePrice: number;
  dealerMoq: number; // Minimum Order Quantity for dealers
  stock: number;
  rating: number;
  reviewCount: number;
  specifications: Record<string, string>;
  warranty: string;
  serviceInfo: string;
  isFeatured?: boolean;
  isNewArrival?: boolean;
  bestSeller?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  pricePerUnit: number; // retailPrice or wholesalePrice depending on role
  isWholesale: boolean;
}

export type OrderStatus = 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';

export type PaymentMethod = 'razorpay' | 'cod' | 'bank_transfer' | 'dealer_credit';

export interface OrderItem {
  productId: string;
  sku: string;
  name: string;
  image: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  isWholesale?: boolean;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  userEmail: string;
  userName: string;
  userPhone: string;
  isDealerOrder: boolean;
  dealerGstin?: string;
  dealerBusinessName?: string;
  items: OrderItem[];
  shippingAddress: Address;
  subtotal: number;
  discount: number;
  deliveryFee: number;
  taxAmount: number; // GST 18%
  grandTotal: number;
  paymentMethod: PaymentMethod;
  paymentStatus: 'paid' | 'pending' | 'failed';
  razorpayPaymentId?: string;
  razorpayOrderId?: string;
  status: OrderStatus;
  trackingNumber?: string;
  carrier?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export type ServiceType = 
  | 'Installation' 
  | 'RO Membrane Replacement' 
  | 'Periodic Maintenance' 
  | 'Water Leakage' 
  | 'Low Flow Rate' 
  | 'Taste or Odor Issue' 
  | 'Pump Repair';

export type ServiceStatus = 'Scheduled' | 'Assigned' | 'In Progress' | 'Completed' | 'Cancelled';

export interface ServiceBooking {
  id: string;
  bookingNumber: string;
  userId: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  productModel: string;
  serviceType: ServiceType;
  preferredDate: string;
  preferredTimeSlot: string;
  description: string;
  address: Address;
  status: ServiceStatus;
  technicianName?: string;
  technicianPhone?: string;
  resolutionNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface NotificationItem {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'order' | 'service' | 'dealer' | 'system' | 'promo';
  link?: string;
  read: boolean;
  createdAt: string;
}

export interface MarketingPostLog {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  caption: string;
  hashtags: string[];
  imageUrl: string;
  status: 'published' | 'queued' | 'failed';
  instagramPostId?: string;
  publishedAt?: string;
  errorMessage?: string;
}
