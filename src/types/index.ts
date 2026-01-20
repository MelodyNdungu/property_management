export type UserRole = 'admin' | 'tenant';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  name: string;
  phone: string;
  createdAt: Date;
  hasAcceptedAgreement?: boolean;
}

export interface Property {
  id: string;
  name: string;
  address: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Unit {
  id: string;
  propertyId: string;
  houseNumber: string;
  rentAmount: number;
  status: 'vacant' | 'occupied';
  bedrooms?: number;
  bathrooms?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Tenant extends User {
  unitId?: string;
  houseNumber?: string;
  moveInDate?: Date;
  agreementUrl?: string;
  hasAcceptedAgreement: boolean;
}

export interface Payment {
  id: string;
  tenantId: string;
  unitId: string;
  amount: number;
  paymentDate: Date;
  paymentMethod: 'mpesa' | 'bank' | 'cash';
  mpesaReference?: string;
  paybillNumber?: string;
  tillNumber?: string;
  status: 'pending' | 'completed' | 'failed';
  recordedBy: string;
  notes?: string;
  createdAt: Date;
}

export interface Bill {
  id: string;
  tenantId: string;
  unitId: string;
  type: 'water' | 'electricity' | 'garbage' | 'service_charge';
  amount: number;
  dueDate: Date;
  status: 'pending' | 'paid' | 'overdue';
  paidDate?: Date;
  createdAt: Date;
}

export interface RentBalance {
  tenantId: string;
  unitId: string;
  totalRent: number;
  totalPaid: number;
  balance: number;
  arrears: number;
  overpayment: number;
  lastPaymentDate?: Date;
}

export interface AuditLog {
  id: string;
  userId: string;
  action: string;
  entityType: string;
  entityId: string;
  details: string;
  timestamp: Date;
  ipAddress?: string;
}

export interface Announcement {
  id: string;
  title: string;
  message: string;
  createdBy: string;
  createdAt: Date;
  targetRole?: UserRole;
}
