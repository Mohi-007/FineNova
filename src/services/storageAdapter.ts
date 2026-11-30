import { Product, Order, ServiceBooking, UserProfile, NotificationItem, MarketingPostLog, DealerStatus } from '../types';
import { SEEDED_PRODUCTS } from '../data/seededProducts';
import { db, isFirebaseConfigured } from './firebase';
import { collection, deleteDoc, doc, getDoc, getDocs, setDoc } from 'firebase/firestore';

const STORAGE_KEYS = {
  PRODUCTS: 'fine_nova_products',
  ORDERS: 'fine_nova_orders',
  USERS: 'fine_nova_users',
  SERVICES: 'fine_nova_services',
  NOTIFICATIONS: 'fine_nova_notifications',
  MARKETING_LOGS: 'fine_nova_marketing_logs',
};

// Initial Seed Users
export const DEMO_USERS: UserProfile[] = [
  {
    id: 'user-customer-01',
    email: 'customer@finenova.com',
    displayName: 'Mohit',
    role: 'customer',
    phone: '+91 9345984304',
    referralCode: 'NOVA-MOHIT-849',
    referralEarnings: 1500,
    savedAddresses: [
      {
        id: 'addr-cust-1',
        name: 'Mohit',
        phone: '+91 9345984304',
        street: 'Chennai',
        landmark: 'Tamil Nadu',
        city: 'Chennai',
        state: 'Tamil Nadu',
        pincode: '600118',
        lat: 13.0827,
        lng: 80.2707,
        isDefault: true,
      }
    ],
    createdAt: new Date(Date.now() - 30 * 86400000).toISOString(),
  },
  {
    id: 'user-dealer-approved',
    email: 'dealer@finenova.com',
    displayName: 'AquaTech Water Solutions Pvt Ltd',
    role: 'dealer',
    phone: '+91 98111 22334',
    dealerStatus: 'approved',
    dealerBusinessName: 'AquaTech Water Solutions Pvt Ltd',
    dealerGstin: '29ABCDE1234F1Z5',
    dealerCity: 'Bengaluru',
    dealerAddress: 'Industrial Area Phase 2, Peenya, Bengaluru, Karnataka 560058',
    referralCode: 'DLR-AQUATECH-01',
    savedAddresses: [
      {
        id: 'addr-dlr-1',
        name: 'AquaTech Central Warehouse',
        phone: '+91 98111 22334',
        street: 'Plot 48B, Peenya 2nd Stage Industrial Estate',
        landmark: 'Near Peenya Metro Station',
        city: 'Bengaluru',
        state: 'Karnataka',
        pincode: '560058',
        lat: 13.0334,
        lng: 77.5140,
        isDefault: true,
      }
    ],
    createdAt: new Date(Date.now() - 60 * 86400000).toISOString(),
  },
  {
    id: 'user-dealer-pending',
    email: 'pending.dealer@finenova.com',
    displayName: 'PureFlow Distributors',
    role: 'dealer',
    phone: '+91 99887 76655',
    dealerStatus: 'pending',
    dealerBusinessName: 'PureFlow Distributors LLP',
    dealerGstin: '27AABCP9876D1Z2',
    dealerCity: 'Mumbai',
    dealerAddress: 'Gala 14, Apex Industrial Estate, Andheri East, Mumbai 400069',
    savedAddresses: [
      {
        id: 'addr-dlr-pending',
        name: 'PureFlow Andheri Hub',
        phone: '+91 99887 76655',
        street: 'Apex Industrial Estate, Andheri Kurla Rd',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400069',
        lat: 19.1136,
        lng: 72.8697,
        isDefault: true,
      }
    ],
    createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
  },
  {
    id: 'user-admin-01',
    email: 'admin@finenova.com',
    displayName: 'Fine Nova Central Admin',
    role: 'admin',
    phone: '+91 98000 11223',
    createdAt: new Date(Date.now() - 120 * 86400000).toISOString(),
  }
];

// Initial Seed Orders
const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-cust-1001',
    orderNumber: 'FN-ORD-2026-8841',
    userId: 'user-customer-01',
    userEmail: 'customer@finenova.com',
    userName: 'Mohit',
    userPhone: '+91 9345984304',
    isDealerOrder: false,
    items: [
      {
        productId: 'fn-pur-01',
        sku: 'FN-RO-ULTRA12',
        name: 'Fine Nova Ultra RO+UV+UF+Alkaline 12L Purifier',
        image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=800&q=80',
        quantity: 1,
        unitPrice: 15499,
        totalPrice: 15499,
      },
      {
        productId: 'fn-flt-03',
        sku: 'FN-FLT-SED-5PACK',
        name: 'Fine Nova 10-Inch Spun Polypropylene 5-Micron Sediment Cartridge (Pack of 5)',
        image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=800&q=80',
        quantity: 1,
        unitPrice: 599,
        totalPrice: 599,
      }
    ],
    shippingAddress: {
      id: 'addr-cust-1',
      name: 'Mohit',
      phone: '+91 9345984304',
      street: 'Chennai',
      city: 'Chennai',
      state: 'Tamil Nadu',
      pincode: '600118',
      lat: 13.0827,
      lng: 80.2707,
    },
    subtotal: 16098,
    discount: 500,
    deliveryFee: 0,
    taxAmount: 2807.64,
    grandTotal: 15598,
    paymentMethod: 'razorpay',
    paymentStatus: 'paid',
    razorpayPaymentId: 'pay_test_rzp_demo_8841',
    razorpayOrderId: 'order_test_rzp_demo_8841',
    status: 'Shipped',
    trackingNumber: 'BLUEDART-88294101',
    carrier: 'Blue Dart Express',
    notes: 'Fragile water purifier handling.',
    createdAt: new Date(Date.now() - 3 * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 86400000).toISOString(),
  },
  {
    id: 'ord-dlr-2001',
    orderNumber: 'FN-B2B-2026-1042',
    userId: 'user-dealer-approved',
    userEmail: 'dealer@finenova.com',
    userName: 'AquaTech Water Solutions Pvt Ltd',
    userPhone: '+91 98111 22334',
    isDealerOrder: true,
    dealerBusinessName: 'AquaTech Water Solutions Pvt Ltd',
    dealerGstin: '29ABCDE1234F1Z5',
    items: [
      {
        productId: 'fn-pmp-01',
        sku: 'FN-PMP-100GPD',
        name: 'Fine Nova 100 GPD Heavy-Duty RO Booster Pump (24V DC)',
        image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
        quantity: 10,
        unitPrice: 1150,
        totalPrice: 11500,
        isWholesale: true,
      },
      {
        productId: 'fn-flt-01',
        sku: 'FN-FLT-RO-MEM80',
        name: 'Fine Nova 80 GPD Thin Film Composite (TFC) RO Membrane Element',
        image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
        quantity: 15,
        unitPrice: 790,
        totalPrice: 11850,
        isWholesale: true,
      }
    ],
    shippingAddress: {
      id: 'addr-dlr-1',
      name: 'AquaTech Central Warehouse',
      phone: '+91 98111 22334',
      street: 'Plot 48B, Peenya 2nd Stage Industrial Estate',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560058',
      lat: 13.0334,
      lng: 77.5140,
    },
    subtotal: 23350,
    discount: 0,
    deliveryFee: 0,
    taxAmount: 4203.00,
    grandTotal: 23350,
    paymentMethod: 'bank_transfer',
    paymentStatus: 'paid',
    status: 'Processing',
    trackingNumber: 'DELHIVERY-B2B-9931',
    carrier: 'Delhivery Surface Cargo',
    notes: 'B2B Wholesale dispatch - Commercial invoice attached.',
    createdAt: new Date(Date.now() - 1 * 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

// Initial Service Bookings
const INITIAL_SERVICES: ServiceBooking[] = [
  {
    id: 'srv-101',
    bookingNumber: 'FN-SRV-9014',
    userId: 'user-customer-01',
    customerName: 'Mohit',
    customerPhone: '+91 9345984304',
    customerEmail: 'customer@finenova.com',
    productModel: 'Fine Nova Ultra RO+UV+UF+Alkaline 12L Purifier',
    serviceType: 'Periodic Maintenance',
    preferredDate: '2026-12-05',
    preferredTimeSlot: '10:00 AM - 01:00 PM',
    description: 'Annual service check and sediment/carbon filter replacement. Water flow has reduced slightly.',
    address: {
      id: 'addr-srv-1',
      name: 'Mohit',
      phone: '+91 9345984304',
      street: 'Chennai',
      city: 'Chennai',
      state: 'Tamil Nadu',
      pincode: '600118',
      lat: 13.0827,
      lng: 80.2707,
    },
    status: 'Assigned',
    technicianName: 'Ramesh Kumar (Certified Technician #418)',
    technicianPhone: '+91 98450 12345',
    resolutionNotes: 'Technician assigned with 10" sediment cartridge and TDS test kit.',
    createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 86400000).toISOString(),
  },
  {
    id: 'srv-102',
    bookingNumber: 'FN-SRV-9022',
    userId: 'user-customer-01',
    customerName: 'Vikram Joshi',
    customerPhone: '+91 97112 34567',
    customerEmail: 'vikram.j@gmail.com',
    productModel: 'Fine Nova Under-Sink Compact RO',
    serviceType: 'Installation',
    preferredDate: '2026-12-03',
    preferredTimeSlot: '02:00 PM - 05:00 PM',
    description: 'New under-counter installation with countertop drilling for SUS304 faucet.',
    address: {
      id: 'addr-srv-2',
      name: 'Vikram Joshi',
      phone: '+91 97112 34567',
      street: 'Villa 18, Palm Meadows, Whitefield',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560066',
      lat: 12.9698,
      lng: 77.7499,
    },
    status: 'Scheduled',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

// Initial Notifications
const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    userId: 'user-customer-01',
    title: 'Order Shipped!',
    message: 'Your order #FN-ORD-2026-8841 has been dispatched via Blue Dart Express. Tracking: BLUEDART-88294101',
    type: 'order',
    link: '/orders',
    read: false,
    createdAt: new Date(Date.now() - 12 * 3600000).toISOString(),
  },
  {
    id: 'notif-2',
    userId: 'user-customer-01',
    title: 'Service Technician Assigned',
    message: 'Technician Ramesh Kumar has been assigned for your Periodic Maintenance on Dec 5th.',
    type: 'service',
    link: '/service-booking',
    read: false,
    createdAt: new Date(Date.now() - 24 * 3600000).toISOString(),
  },
  {
    id: 'notif-3',
    userId: 'user-dealer-approved',
    title: 'Wholesale Application Approved',
    message: 'Congratulations! Your AquaTech Water Solutions dealer account has been approved. You now enjoy Tier-1 wholesale pricing.',
    type: 'dealer',
    link: '/dealer/dashboard',
    read: true,
    createdAt: new Date(Date.now() - 50 * 86400000).toISOString(),
  },
  {
    id: 'notif-4',
    userId: 'user-admin-01',
    title: 'New Dealer Application Pending',
    message: 'PureFlow Distributors LLP submitted their GSTIN documentation for review.',
    type: 'dealer',
    link: '/admin/dealers',
    read: false,
    createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
  }
];

// Initial Marketing Logs
const INITIAL_MARKETING_LOGS: MarketingPostLog[] = [
  {
    id: 'mkt-01',
    productId: 'fn-pur-01',
    productName: 'Fine Nova Ultra RO+UV+UF+Alkaline 12L Purifier',
    sku: 'FN-RO-ULTRA12',
    caption: '💧 Pure water isn’t a luxury—it’s peace of mind for your family. Meet the Fine Nova Ultra: 8-Stage filtration, active copper remineralization, and TDS reduction up to 2500 ppm. Guaranteed crystal clear taste every day.\n\n#WaterPurifier #FineNova #PureWater #AlkalineWater #CleanWaterIndia #SafeDrinkingWater #HomeAppliances',
    hashtags: ['#WaterPurifier', '#FineNova', '#PureWater', '#AlkalineWater', '#CleanWaterIndia'],
    imageUrl: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=800&q=80',
    status: 'published',
    instagramPostId: 'ig_post_1794285910248',
    publishedAt: new Date(Date.now() - 24 * 3600000).toISOString(),
  },
  {
    id: 'mkt-02',
    productId: 'fn-pmp-01',
    productName: 'Fine Nova 100 GPD Heavy-Duty RO Booster Pump (24V DC)',
    sku: 'FN-PMP-100GPD',
    caption: '⚡ Unmatched pressure, zero compromise. Engineered with 100% electrolytic pure copper winding, the Fine Nova 100 GPD Booster Pump delivers consistent 125 PSI with whisper-quiet damping.\n\n#FineNovaPumps #BoosterPump #ROComponents #WaterTreatment #IndustrialGrade',
    hashtags: ['#FineNovaPumps', '#BoosterPump', '#ROComponents', '#WaterTreatment'],
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
    status: 'published',
    instagramPostId: 'ig_post_1794285910399',
    publishedAt: new Date(Date.now() - 48 * 3600000).toISOString(),
  }
];

// Helper to read/write LocalStorage
function getFromStorage<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (e) {
    console.error(`Error reading ${key} from storage`, e);
    return defaultValue;
  }
}

function setToStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error(`Error writing ${key} to storage`, e);
  }
}

async function getFirestoreCollection<T>(name: string): Promise<T[]> {
  if (!isFirebaseConfigured || !db) return [];
  const snapshot = await getDocs(collection(db, name));
  return snapshot.docs.map((item) => item.data() as T);
}

async function getFirestoreDocument<T>(name: string, id: string): Promise<T | null> {
  if (!isFirebaseConfigured || !db) return null;
  const snapshot = await getDoc(doc(db, name, id));
  return snapshot.exists() ? (snapshot.data() as T) : null;
}

async function saveFirestoreDocument(name: string, id: string, data: object): Promise<void> {
  if (!isFirebaseConfigured || !db) return;
  await setDoc(doc(db, name, id), data, { merge: true });
}

async function deleteFirestoreDocument(name: string, id: string): Promise<void> {
  if (!isFirebaseConfigured || !db) return;
  await deleteDoc(doc(db, name, id));
}

// Storage Adapter Class
export class StorageAdapter {
  // PRODUCTS
  static async getProducts(): Promise<Product[]> {
    if (isFirebaseConfigured) {
      const live = await getFirestoreCollection<Product>('products');
      if (live.length > 0) return live;
      await Promise.all(SEEDED_PRODUCTS.map((product) => saveFirestoreDocument('products', product.id, product)));
      return SEEDED_PRODUCTS;
    }
    const stored = getFromStorage<Product[]>(STORAGE_KEYS.PRODUCTS, []);
    if (!stored || stored.length === 0) {
      setToStorage(STORAGE_KEYS.PRODUCTS, SEEDED_PRODUCTS);
      return SEEDED_PRODUCTS;
    }
    return stored;
  }

  static async getProductById(id: string): Promise<Product | null> {
    const products = await this.getProducts();
    return products.find(p => p.id === id || p.sku.toLowerCase() === id.toLowerCase()) || null;
  }

  static async saveProduct(product: Product): Promise<Product> {
    await saveFirestoreDocument('products', product.id, product);
    const products = await this.getProducts();
    const index = products.findIndex(p => p.id === product.id);
    if (index >= 0) {
      products[index] = product;
    } else {
      products.unshift(product);
    }
    setToStorage(STORAGE_KEYS.PRODUCTS, products);
    return product;
  }

  static async deleteProduct(id: string): Promise<boolean> {
    await deleteFirestoreDocument('products', id);
    const products = await this.getProducts();
    const filtered = products.filter(p => p.id !== id);
    setToStorage(STORAGE_KEYS.PRODUCTS, filtered);
    return true;
  }

  static async updateProductStock(id: string, deltaOrExact: number, isDelta = false): Promise<Product | null> {
    const products = await this.getProducts();
    const product = products.find(p => p.id === id);
    if (!product) return null;
    product.stock = isDelta ? Math.max(0, product.stock + deltaOrExact) : Math.max(0, deltaOrExact);
    await saveFirestoreDocument('products', product.id, product);
    setToStorage(STORAGE_KEYS.PRODUCTS, products);
    return product;
  }

  // ORDERS
  static async getOrders(): Promise<Order[]> {
    if (isFirebaseConfigured) {
      const live = await getFirestoreCollection<Order>('orders');
      if (live.length > 0) return live;
      await Promise.all(INITIAL_ORDERS.map((order) => saveFirestoreDocument('orders', order.id, order)));
      return INITIAL_ORDERS;
    }
    const stored = getFromStorage<Order[]>(STORAGE_KEYS.ORDERS, []);
    if (!stored || stored.length === 0) {
      setToStorage(STORAGE_KEYS.ORDERS, INITIAL_ORDERS);
      return INITIAL_ORDERS;
    }
    return stored;
  }

  static async getOrdersByUserId(userId: string): Promise<Order[]> {
    const orders = await this.getOrders();
    return orders.filter(o => o.userId === userId);
  }

  static async createOrder(orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>): Promise<Order> {
    const orders = await this.getOrders();
    const newOrder: Order = {
      ...orderData,
      id: `ord-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    orders.unshift(newOrder);
    await saveFirestoreDocument('orders', newOrder.id, newOrder);
    setToStorage(STORAGE_KEYS.ORDERS, orders);

    // Automatically decrement inventory stock
    for (const item of newOrder.items) {
      await this.updateProductStock(item.productId, -item.quantity, true);
    }

    // Add in-app notification for the user
    await this.addNotification(
      newOrder.userId,
      `Order Confirmed: ${newOrder.orderNumber}`,
      `Thank you for your order! We are preparing items for dispatch.`,
      'order',
      '/orders'
    );

    return newOrder;
  }

  static async updateOrderStatus(
    orderId: string, 
    status: Order['status'], 
    trackingNumber?: string, 
    carrier?: string
  ): Promise<Order | null> {
    const orders = await this.getOrders();
    const order = orders.find(o => o.id === orderId);
    if (!order) return null;
    order.status = status;
    if (trackingNumber) order.trackingNumber = trackingNumber;
    if (carrier) order.carrier = carrier;
    order.updatedAt = new Date().toISOString();
    await saveFirestoreDocument('orders', order.id, order);
    setToStorage(STORAGE_KEYS.ORDERS, orders);

    // Notify user
    await this.addNotification(
      order.userId,
      `Order Status: ${status}`,
      `Your order #${order.orderNumber} status changed to ${status}${trackingNumber ? ` (Tracking: ${trackingNumber})` : ''}.`,
      'order',
      '/orders'
    );

    return order;
  }

  // USERS & DEALERS
  static async getUsers(): Promise<UserProfile[]> {
    if (isFirebaseConfigured) {
      const live = await getFirestoreCollection<UserProfile>('users');
      if (live.length > 0) return live;
      await Promise.all(DEMO_USERS.map((user) => saveFirestoreDocument('users', user.id, user)));
      return DEMO_USERS;
    }
    const stored = getFromStorage<UserProfile[]>(STORAGE_KEYS.USERS, []);
    if (!stored || stored.length === 0) {
      setToStorage(STORAGE_KEYS.USERS, DEMO_USERS);
      return DEMO_USERS;
    }
    return stored;
  }

  static async getUserById(userId: string): Promise<UserProfile | null> {
    if (isFirebaseConfigured) {
      const live = await getFirestoreDocument<UserProfile>('users', userId);
      if (live) return live;
    }
    const users = await this.getUsers();
    return users.find(u => u.id === userId) || null;
  }

  static async saveUser(user: UserProfile): Promise<UserProfile> {
    await saveFirestoreDocument('users', user.id, user);
    const users = await this.getUsers();
    const idx = users.findIndex(u => u.id === user.id || u.email.toLowerCase() === user.email.toLowerCase());
    if (idx >= 0) {
      users[idx] = { ...users[idx], ...user };
    } else {
      users.push(user);
    }
    setToStorage(STORAGE_KEYS.USERS, users);
    return user;
  }

  static async updateDealerStatus(dealerId: string, status: DealerStatus): Promise<UserProfile | null> {
    const users = await this.getUsers();
    const dealer = users.find(u => u.id === dealerId);
    if (!dealer) return null;
    dealer.dealerStatus = status;
    await saveFirestoreDocument('users', dealer.id, dealer);
    setToStorage(STORAGE_KEYS.USERS, users);

    await this.addNotification(
      dealer.id,
      `Dealer Account Status: ${status.toUpperCase()}`,
      status === 'approved' 
        ? 'Your wholesale dealer account has been approved! You now have access to wholesale pricing and bulk ordering.'
        : `Your dealer application status has been updated to: ${status}.`,
      'dealer',
      '/dealer/dashboard'
    );

    return dealer;
  }

  // SERVICES
  static async getServices(): Promise<ServiceBooking[]> {
    if (isFirebaseConfigured) {
      const live = await getFirestoreCollection<ServiceBooking>('services');
      if (live.length > 0) return live;
      await Promise.all(INITIAL_SERVICES.map((service) => saveFirestoreDocument('services', service.id, service)));
      return INITIAL_SERVICES;
    }
    const stored = getFromStorage<ServiceBooking[]>(STORAGE_KEYS.SERVICES, []);
    if (!stored || stored.length === 0) {
      setToStorage(STORAGE_KEYS.SERVICES, INITIAL_SERVICES);
      return INITIAL_SERVICES;
    }
    return stored;
  }

  static async getServicesByUserId(userId: string): Promise<ServiceBooking[]> {
    const services = await this.getServices();
    return services.filter(s => s.userId === userId);
  }

  static async createServiceBooking(
    bookingData: Omit<ServiceBooking, 'id' | 'bookingNumber' | 'createdAt' | 'updatedAt' | 'status'>
  ): Promise<ServiceBooking> {
    const services = await this.getServices();
    const newService: ServiceBooking = {
      ...bookingData,
      id: `srv-${Date.now()}`,
      bookingNumber: `FN-SRV-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'Scheduled',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    services.unshift(newService);
    await saveFirestoreDocument('services', newService.id, newService);
    setToStorage(STORAGE_KEYS.SERVICES, services);

    await this.addNotification(
      newService.userId,
      `Service Booked: ${newService.bookingNumber}`,
      `Your request for ${newService.serviceType} on ${newService.preferredDate} (${newService.preferredTimeSlot}) is registered.`,
      'service',
      '/service-booking'
    );

    return newService;
  }

  static async updateServiceStatus(
    id: string,
    status: ServiceBooking['status'],
    technicianName?: string,
    technicianPhone?: string,
    notes?: string
  ): Promise<ServiceBooking | null> {
    const services = await this.getServices();
    const service = services.find(s => s.id === id);
    if (!service) return null;
    service.status = status;
    if (technicianName) service.technicianName = technicianName;
    if (technicianPhone) service.technicianPhone = technicianPhone;
    if (notes) service.resolutionNotes = notes;
    service.updatedAt = new Date().toISOString();
    await saveFirestoreDocument('services', service.id, service);
    setToStorage(STORAGE_KEYS.SERVICES, services);

    await this.addNotification(
      service.userId,
      `Service Update: ${service.bookingNumber}`,
      `Your service appointment status is now ${status}. ${technicianName ? `Assigned to: ${technicianName}` : ''}`,
      'service',
      '/service-booking'
    );

    return service;
  }

  // NOTIFICATIONS
  static async getNotifications(userId: string): Promise<NotificationItem[]> {
    if (isFirebaseConfigured) {
      const live = await getFirestoreCollection<NotificationItem>('notifications');
      if (live.length > 0) return live.filter((item) => item.userId === userId);
      await Promise.all(INITIAL_NOTIFICATIONS.map((item) => saveFirestoreDocument('notifications', item.id, item)));
      return INITIAL_NOTIFICATIONS.filter((item) => item.userId === userId);
    }
    const stored = getFromStorage<NotificationItem[]>(STORAGE_KEYS.NOTIFICATIONS, []);
    if (!stored || stored.length === 0) {
      setToStorage(STORAGE_KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS);
      return INITIAL_NOTIFICATIONS.filter(n => n.userId === userId);
    }
    return stored.filter(n => n.userId === userId);
  }

  static async addNotification(
    userId: string,
    title: string,
    message: string,
    type: NotificationItem['type'] = 'system',
    link?: string
  ): Promise<NotificationItem> {
    const list = getFromStorage<NotificationItem[]>(STORAGE_KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS);
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      userId,
      title,
      message,
      type,
      link,
      read: false,
      createdAt: new Date().toISOString(),
    };
    list.unshift(newNotif);
    await saveFirestoreDocument('notifications', newNotif.id, newNotif);
    setToStorage(STORAGE_KEYS.NOTIFICATIONS, list);
    return newNotif;
  }

  static async markNotificationRead(id: string): Promise<void> {
    const list = getFromStorage<NotificationItem[]>(STORAGE_KEYS.NOTIFICATIONS, []);
    const item = list.find(n => n.id === id);
    if (item) {
      item.read = true;
      await saveFirestoreDocument('notifications', item.id, item);
      setToStorage(STORAGE_KEYS.NOTIFICATIONS, list);
    }
  }

  static async markAllNotificationsRead(userId: string): Promise<void> {
    const list = getFromStorage<NotificationItem[]>(STORAGE_KEYS.NOTIFICATIONS, []);
    list.forEach(n => {
      if (n.userId === userId) n.read = true;
    });
    await Promise.all(
      list
        .filter((item) => item.userId === userId)
        .map((item) => saveFirestoreDocument('notifications', item.id, item))
    );
    setToStorage(STORAGE_KEYS.NOTIFICATIONS, list);
  }

  // MARKETING LOGS
  static async getMarketingLogs(): Promise<MarketingPostLog[]> {
    if (isFirebaseConfigured) {
      const live = await getFirestoreCollection<MarketingPostLog>('marketing_logs');
      if (live.length > 0) return live;
      await Promise.all(INITIAL_MARKETING_LOGS.map((item) => saveFirestoreDocument('marketing_logs', item.id, item)));
      return INITIAL_MARKETING_LOGS;
    }
    const stored = getFromStorage<MarketingPostLog[]>(STORAGE_KEYS.MARKETING_LOGS, []);
    if (!stored || stored.length === 0) {
      setToStorage(STORAGE_KEYS.MARKETING_LOGS, INITIAL_MARKETING_LOGS);
      return INITIAL_MARKETING_LOGS;
    }
    return stored;
  }

  static async addMarketingLog(log: Omit<MarketingPostLog, 'id'>): Promise<MarketingPostLog> {
    const list = await this.getMarketingLogs();
    const newLog: MarketingPostLog = {
      ...log,
      id: `mkt-${Date.now()}`,
    };
    list.unshift(newLog);
    await saveFirestoreDocument('marketing_logs', newLog.id, newLog);
    setToStorage(STORAGE_KEYS.MARKETING_LOGS, list);
    return newLog;
  }
}
