
export enum Role {
  ADMIN = 'ADMIN',
  KARDEX_ADMIN = 'KARDEX_ADMIN', // Supervisor Agroquímico
  FIELD_SUPERVISOR = 'FIELD_SUPERVISOR', // Supervisor de Campo
  HARVER = 'HARVER' // Empleado / Cosechador
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  organizationId: string;
}

export interface Agrochemical {
  id: string;
  code: string;
  name: string;
  description: string;
  cost: number;
  metric: string;
  quantity: number;
  expDate: string;
  needValidation: boolean;
  isOnKardex: boolean;
}

export interface Tool {
  id: string;
  code: string;
  name: string;
  description: string;
  cost: number;
  quantity: number;
  needValidation: boolean;
  isOnKardex: boolean;
}

export interface KardexEntry {
  id: string;
  date: string;
  transaction: 'IN' | 'OUT';
  quantity: number;
  unitPrice: number;
  total: number;
  detail: string;
  itemId: string; // Puede ser tool o agrochemical
  itemType: 'TOOL' | 'CHEMICAL';
}
