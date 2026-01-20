// Local storage service for persisting data
const STORAGE_KEYS = {
  PROPERTIES: 'rm_properties',
  UNITS: 'rm_units',
  TENANTS: 'rm_tenants',
  PAYMENTS: 'rm_payments',
  BILLS: 'rm_bills',
  RENT_BALANCES: 'rm_rent_balances',
  ANNOUNCEMENTS: 'rm_announcements',
};

export const localStorageService = {
  // Generic get/set methods
  get: <T>(key: string, defaultValue: T): T => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return defaultValue;
    }
  },

  set: <T>(key: string, value: T): void => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Error writing to localStorage:', error);
    }
  },

  remove: (key: string): void => {
    localStorage.removeItem(key);
  },

  clear: (): void => {
    Object.values(STORAGE_KEYS).forEach(key => localStorage.removeItem(key));
  },

  // Specific methods for each data type
  getProperties: () => localStorageService.get(STORAGE_KEYS.PROPERTIES, []),
  setProperties: (data: any[]) => localStorageService.set(STORAGE_KEYS.PROPERTIES, data),

  getUnits: () => localStorageService.get(STORAGE_KEYS.UNITS, []),
  setUnits: (data: any[]) => localStorageService.set(STORAGE_KEYS.UNITS, data),

  getTenants: () => localStorageService.get(STORAGE_KEYS.TENANTS, []),
  setTenants: (data: any[]) => localStorageService.set(STORAGE_KEYS.TENANTS, data),

  getPayments: () => localStorageService.get(STORAGE_KEYS.PAYMENTS, []),
  setPayments: (data: any[]) => localStorageService.set(STORAGE_KEYS.PAYMENTS, data),

  getBills: () => localStorageService.get(STORAGE_KEYS.BILLS, []),
  setBills: (data: any[]) => localStorageService.set(STORAGE_KEYS.BILLS, data),

  getRentBalances: () => localStorageService.get(STORAGE_KEYS.RENT_BALANCES, []),
  setRentBalances: (data: any[]) => localStorageService.set(STORAGE_KEYS.RENT_BALANCES, data),

  getAnnouncements: () => localStorageService.get(STORAGE_KEYS.ANNOUNCEMENTS, []),
  setAnnouncements: (data: any[]) => localStorageService.set(STORAGE_KEYS.ANNOUNCEMENTS, data),
};
