import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, UserRole, DealerStatus } from '../types';
import { StorageAdapter, DEMO_USERS } from '../services/storageAdapter';
import { auth, isFirebaseConfigured } from '../services/firebase';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';

interface AuthContextType {
  user: UserProfile | null;
  role: UserRole;
  isDealerApproved: boolean;
  dealerStatus: DealerStatus | null;
  isLoading: boolean;
  login: (email: string, role?: UserRole) => Promise<boolean>;
  loginAsDemo: (demoRole: 'customer' | 'dealer-approved' | 'dealer-pending' | 'admin') => Promise<void>;
  registerCustomer: (name: string, email: string, phone: string, referralCode?: string) => Promise<UserProfile>;
  registerDealer: (businessData: {
    businessName: string;
    contactName: string;
    email: string;
    phone: string;
    gstin: string;
    city: string;
    address: string;
  }) => Promise<UserProfile>;
  logout: () => void;
  updateProfile: (updatedData: Partial<UserProfile>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const CURRENT_USER_KEY = 'fine_nova_current_user';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load persisted user or default to Customer demo
    const loadSavedUser = async () => {
      try {
        const saved = localStorage.getItem(CURRENT_USER_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          // Refetch from storage to get latest status (e.g. if dealer was approved)
          const latest = await StorageAdapter.getUserById(parsed.id);
          setUser(latest || parsed);
        } else {
          // Default to Customer demo for instant testing
          const defaultCust = DEMO_USERS[0];
          setUser(defaultCust);
          localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(defaultCust));
        }
      } catch (err) {
        console.error('Failed to load user session', err);
        setUser(DEMO_USERS[0]);
      } finally {
        setIsLoading(false);
      }
    };
    loadSavedUser();
  }, []);

  const login = async (email: string, expectedRole?: UserRole): Promise<boolean> => {
    setIsLoading(true);
    try {
      if (isFirebaseConfigured && auth) {
        const existing = await StorageAdapter.getUsers();
        const profile = existing.find(u => u.email.toLowerCase() === email.toLowerCase());
        if (!profile) return false;
        if (expectedRole && profile.role !== expectedRole) return false;
        setUser(profile);
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(profile));
        return true;
      }
      const users = await StorageAdapter.getUsers();
      const existing = users.find(u => u.email.toLowerCase() === email.toLowerCase());
      if (existing) {
        if (expectedRole && existing.role !== expectedRole) {
          // If trying to login as admin but user is not admin
          console.warn(`Role mismatch: Expected ${expectedRole}, got ${existing.role}`);
          return false;
        }
        setUser(existing);
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(existing));
        return true;
      }
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const loginAsDemo = async (demoRole: 'customer' | 'dealer-approved' | 'dealer-pending' | 'admin') => {
    setIsLoading(true);
    let targetUser: UserProfile;
    switch (demoRole) {
      case 'customer':
        targetUser = DEMO_USERS[0];
        break;
      case 'dealer-approved':
        targetUser = DEMO_USERS[1];
        break;
      case 'dealer-pending':
        targetUser = DEMO_USERS[2];
        break;
      case 'admin':
        targetUser = DEMO_USERS[3];
        break;
    }
    if (isFirebaseConfigured && auth) {
      const password = demoRole === 'customer' || demoRole === 'admin'
        ? (demoRole === 'customer' ? 'Customer@123' : 'Admin@123')
        : 'Dealer@123';
      try {
        await signInWithEmailAndPassword(auth, targetUser.email, password);
      } catch {
        await createUserWithEmailAndPassword(auth, targetUser.email, password);
      }
      await StorageAdapter.saveUser(targetUser);
    }
    // Check if updated in storage adapter
    const fresh = await StorageAdapter.getUserById(targetUser.id);
    const finalUser = fresh || targetUser;
    setUser(finalUser);
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(finalUser));
    setIsLoading(false);
  };

  const registerCustomer = async (
    name: string, 
    email: string, 
    phone: string, 
    referralCode?: string
  ): Promise<UserProfile> => {
    setIsLoading(true);
    const newCustomer: UserProfile = {
      id: `user-${Date.now()}`,
      displayName: name,
      email,
      phone,
      role: 'customer',
      referralCode: `NOVA-${name.slice(0, 4).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`,
      referredBy: referralCode || undefined,
      referralEarnings: 0,
      createdAt: new Date().toISOString(),
    };
    await StorageAdapter.saveUser(newCustomer);
    setUser(newCustomer);
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newCustomer));
    setIsLoading(false);
    return newCustomer;
  };

  const registerDealer = async (businessData: {
    businessName: string;
    contactName: string;
    email: string;
    phone: string;
    gstin: string;
    city: string;
    address: string;
  }): Promise<UserProfile> => {
    setIsLoading(true);
    const newDealer: UserProfile = {
      id: `dealer-${Date.now()}`,
      displayName: businessData.contactName,
      email: businessData.email,
      phone: businessData.phone,
      role: 'dealer',
      dealerStatus: 'pending', // Starts in pending review
      dealerBusinessName: businessData.businessName,
      dealerGstin: businessData.gstin,
      dealerCity: businessData.city,
      dealerAddress: businessData.address,
      savedAddresses: [
        {
          id: `addr-${Date.now()}`,
          name: businessData.businessName,
          phone: businessData.phone,
          street: businessData.address,
          city: businessData.city,
          state: 'Registered State',
          pincode: '400001',
          isDefault: true,
        }
      ],
      createdAt: new Date().toISOString(),
    };

    await StorageAdapter.saveUser(newDealer);
    setUser(newDealer);
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newDealer));

    // Notify admin
    await StorageAdapter.addNotification(
      'user-admin-01',
      'New Dealer Application Submitted',
      `${businessData.businessName} (GSTIN: ${businessData.gstin}) applied for wholesale dealer status.`,
      'dealer',
      '/admin/dealers'
    );

    setIsLoading(false);
    return newDealer;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(CURRENT_USER_KEY);
  };

  const updateProfile = async (updatedData: Partial<UserProfile>) => {
    if (!user) return;
    const updated: UserProfile = { ...user, ...updatedData };
    setUser(updated);
    await StorageAdapter.saveUser(updated);
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(updated));
  };

  const role = user?.role || 'customer';
  const dealerStatus = user?.dealerStatus || null;
  const isDealerApproved = user?.role === 'dealer' && user?.dealerStatus === 'approved';

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        isDealerApproved,
        dealerStatus,
        isLoading,
        login,
        loginAsDemo,
        registerCustomer,
        registerDealer,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
