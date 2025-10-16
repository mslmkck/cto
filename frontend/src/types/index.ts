export enum UserRole {
  USER = 'USER',
  COMPANY_ADMIN = 'COMPANY_ADMIN',
  SERVICE_TECH = 'SERVICE_TECH',
}

export enum FaultStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export enum Priority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL',
}

export enum FileType {
  IMAGE = 'IMAGE',
  VIDEO = 'VIDEO',
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  companyId: string | null;
  company?: Company;
  createdAt: string;
  updatedAt: string;
}

export interface Company {
  id: string;
  name: string;
  description?: string;
  contactEmail: string;
  contactPhone?: string;
  address?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Machine {
  id: string;
  companyId: string;
  modelName: string;
  category: string;
  serialNumber: string;
  description?: string;
  company?: Company;
  createdAt: string;
  updatedAt: string;
}

export interface FaultRequest {
  id: string;
  userId: string;
  machineId: string;
  companyId: string;
  title: string;
  description: string;
  status: FaultStatus;
  priority: Priority;
  assignedTo?: string;
  user?: User;
  machine?: Machine;
  company?: Company;
  assignedTech?: User;
  media?: FaultMedia[];
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
}

export interface FaultMedia {
  id: string;
  faultRequestId: string;
  filePath: string;
  fileType: FileType;
  fileSize: number;
  uploadedAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface LoginResponse {
  user: User;
  token: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
  role?: UserRole;
  companyId?: string;
}

export interface LoginData {
  email: string;
  password: string;
}
