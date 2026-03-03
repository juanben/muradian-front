
import { Agrochemical, Tool } from '../types';
import { INITIAL_CHEMICALS, INITIAL_TOOLS } from '../constants';

class InventoryService {
  private chemicals: Agrochemical[] = [...INITIAL_CHEMICALS];
  private tools: Tool[] = [...INITIAL_TOOLS];

  async getAgrochemicals(): Promise<Agrochemical[]> {
    // Simulación de delay de API
    return new Promise((resolve) => {
      setTimeout(() => resolve(this.chemicals), 300);
    });
  }

  async getTools(): Promise<Tool[]> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(this.tools), 300);
    });
  }

  async updateAgrochemicalStock(id: string, newQuantity: number): Promise<boolean> {
    const index = this.chemicals.findIndex(c => c.id === id);
    if (index !== -1) {
      this.chemicals[index] = { ...this.chemicals[index], quantity: newQuantity };
      return true;
    }
    return false;
  }

  async updateToolStock(id: string, newQuantity: number): Promise<boolean> {
    const index = this.tools.findIndex(t => t.id === id);
    if (index !== -1) {
      this.tools[index] = { ...this.tools[index], quantity: newQuantity };
      return true;
    }
    return false;
  }

  async validateItem(id: string, type: 'CHEMICAL' | 'TOOL'): Promise<void> {
    if (type === 'CHEMICAL') {
      const item = this.chemicals.find(c => c.id === id);
      if (item) item.needValidation = false;
    } else {
      const item = this.tools.find(t => t.id === id);
      if (item) item.needValidation = false;
    }
  }
}

export const inventoryService = new InventoryService();
