import * as db from './db';
import { isMongoDBConfigured } from './mongodb';

export interface GuestbookEntry {
  id: string;
  name: string;
  message: string;
  timestamp: number;
}

// In-memory fallback storage (only used when MongoDB is not configured)
class InMemoryStore {
  private store: Record<string, any> = {};
  private entries: GuestbookEntry[] = [];

  getEntries(): GuestbookEntry[] {
    return this.entries.sort((a, b) => b.timestamp - a.timestamp);
  }

  addEntry(name: string, message: string): GuestbookEntry {
    const entry: GuestbookEntry = {
      id: Date.now().toString(),
      name,
      message,
      timestamp: Date.now(),
    };
    this.entries.push(entry);
    return entry;
  }

  get(key: string): any {
    return this.store[key];
  }

  set(key: string, value: any): any {
    this.store[key] = value;
    return value;
  }
}

const memoryStore = new InMemoryStore();

if (!isMongoDBConfigured) {
  console.warn('⚠️  Using in-memory storage. Data will be lost on server restart.');
  console.warn('   Add MONGODB_URI to .env.local for persistent storage.');
}

export async function getEntries(): Promise<GuestbookEntry[]> {
  if (isMongoDBConfigured) {
    try {
      return await db.getGuestbookEntries();
    } catch (error) {
      console.error('Database error, falling back to memory:', error);
      return memoryStore.getEntries();
    }
  }
  return memoryStore.getEntries();
}

export async function addEntry(name: string, message: string): Promise<GuestbookEntry> {
  if (isMongoDBConfigured) {
    try {
      return await db.addGuestbookEntry(name, message);
    } catch (error) {
      console.error('Database error, falling back to memory:', error);
      return memoryStore.addEntry(name, message);
    }
  }
  return memoryStore.addEntry(name, message);
}

export const kv = {
  async get(key: string) {
    if (isMongoDBConfigured) {
      try {
        if (key === 'portfolio_projects') {
          return await db.getPortfolioProjects();
        }
        return null;
      } catch (error) {
        console.error('Database error, falling back to memory:', error);
        return memoryStore.get(key);
      }
    }
    return memoryStore.get(key);
  },
  
  async set(key: string, value: any) {
    if (isMongoDBConfigured) {
      try {
        if (key === 'portfolio_projects') {
          await db.setPortfolioProjects(value);
          return value;
        }
        return value;
      } catch (error) {
        console.error('Database error, falling back to memory:', error);
        return memoryStore.set(key, value);
      }
    }
    return memoryStore.set(key, value);
  },
};
