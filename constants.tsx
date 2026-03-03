
import { Role, Agrochemical, Tool, User, KardexEntry } from './types';

export const INITIAL_CHEMICALS: Agrochemical[] = [
  { id: 'c1', code: 'CH001', name: 'Cupravit', description: 'Fungicida preventivo', cost: 25.5, metric: 'Kg', quantity: 45, expDate: '2025-12-31', needValidation: false, isOnKardex: true },
  { id: 'c2', code: 'CH002', name: 'Vertimec', description: 'Acaricida/Insecticida', cost: 120.0, metric: 'L', quantity: 12, expDate: '2024-06-15', needValidation: true, isOnKardex: true },
];

export const INITIAL_TOOLS: Tool[] = [
  { id: 't1', code: 'TL001', name: 'Tijeras de Poda', description: 'Acero inoxidable 8"', cost: 15.0, quantity: 50, needValidation: false, isOnKardex: true },
  { id: 't2', code: 'TL002', name: 'Bomba de Espalda', description: 'Manual 20L', cost: 85.0, quantity: 5, needValidation: true, isOnKardex: true },
];

export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Carlos Admin', email: 'admin@floricola.com', role: Role.ADMIN, organizationId: 'org1' },
  { id: 'u2', name: 'Roberto Kardex', email: 'roberto@floricola.com', role: Role.KARDEX_ADMIN, organizationId: 'org1' },
  { id: 'u3', name: 'Laura Campo', email: 'laura@floricola.com', role: Role.FIELD_SUPERVISOR, organizationId: 'org1' },
  { id: 'u4', name: 'Juan Harver', email: 'juan@floricola.com', role: Role.HARVER, organizationId: 'org1' },
];

export const MOCK_KARDEX: KardexEntry[] = [
  { id: 'k1', date: '2023-11-20T10:00:00', transaction: 'IN', quantity: 10, unitPrice: 25.5, total: 255.0, detail: 'Compra inicial', itemId: 'c1', itemType: 'CHEMICAL' },
  { id: 'k2', date: '2023-11-21T14:30:00', transaction: 'OUT', quantity: 2, unitPrice: 25.5, total: 51.0, detail: 'Mezcla Lote A', itemId: 'c1', itemType: 'CHEMICAL' },
  { id: 'k3', date: '2023-11-22T09:00:00', transaction: 'IN', quantity: 20, unitPrice: 15.0, total: 300.0, detail: 'Ingreso Tijeras', itemId: 't1', itemType: 'TOOL' },
  { id: 'k4', date: '2023-11-23T11:00:00', transaction: 'OUT', quantity: 5, unitPrice: 15.0, total: 75.0, detail: 'Entrega a Poda', itemId: 't1', itemType: 'TOOL' },
];
