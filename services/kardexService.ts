
import { KardexEntry } from '../types';
import { MOCK_KARDEX } from '../constants';

class KardexService {
  private entries: KardexEntry[] = [...MOCK_KARDEX];

  async getEntries(): Promise<KardexEntry[]> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(this.entries), 400);
    });
  }

  async addEntry(entry: Omit<KardexEntry, 'id'>): Promise<KardexEntry> {
    const newEntry: KardexEntry = {
      ...entry,
      id: `k-${Date.now()}`
    };
    this.entries = [newEntry, ...this.entries];
    return newEntry;
  }

  async getEntriesByItem(itemId: string): Promise<KardexEntry[]> {
    return this.entries.filter(e => e.itemId === itemId);
  }

  async getDailySummary(date: string): Promise<{ totalIn: number, totalOut: number }> {
    const dayEntries = this.entries.filter(e => e.date.startsWith(date));
    return dayEntries.reduce((acc, curr) => {
      if (curr.transaction === 'IN') acc.totalIn += curr.total;
      else acc.totalOut += curr.total;
      return acc;
    }, { totalIn: 0, totalOut: 0 });
  }
}

export const kardexService = new KardexService();
