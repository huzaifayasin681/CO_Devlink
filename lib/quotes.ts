import { getDb, isMongoDBConfigured } from './mongodb';

export interface QuoteRequest {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  serviceType: string | string[];
  projectDescription: string;
  budget: string;
  customBudget?: string;
  timeline: string;
  features: string[];
  additionalInfo?: string;
  status: 'pending' | 'reviewed' | 'contacted' | 'closed';
  createdAt: number;
}

const inMemoryQuotes: QuoteRequest[] = [];

export async function getQuoteRequests(): Promise<QuoteRequest[]> {
  if (!isMongoDBConfigured) {
    return inMemoryQuotes.sort((a, b) => b.createdAt - a.createdAt);
  }

  const db = await getDb();
  if (!db) return inMemoryQuotes;

  const quotes = await db
    .collection<QuoteRequest>('quotes')
    .find()
    .sort({ createdAt: -1 })
    .toArray();

  return quotes;
}

export async function addQuoteRequest(data: Omit<QuoteRequest, 'id' | 'createdAt' | 'status'>): Promise<QuoteRequest> {
  const quote: QuoteRequest = {
    ...data,
    id: Date.now().toString(),
    createdAt: Date.now(),
    status: 'pending',
  };

  if (!isMongoDBConfigured) {
    inMemoryQuotes.push(quote);
    return quote;
  }

  const db = await getDb();
  if (!db) {
    inMemoryQuotes.push(quote);
    return quote;
  }

  await db.collection('quotes').insertOne(quote);
  return quote;
}

export async function updateQuoteStatus(id: string, status: QuoteRequest['status']): Promise<void> {
  if (!isMongoDBConfigured) {
    const quote = inMemoryQuotes.find(q => q.id === id);
    if (quote) quote.status = status;
    return;
  }

  const db = await getDb();
  if (!db) return;

  await db.collection('quotes').updateOne({ id }, { $set: { status } });
}

export async function deleteQuoteRequest(id: string): Promise<void> {
  if (!isMongoDBConfigured) {
    const index = inMemoryQuotes.findIndex(q => q.id === id);
    if (index > -1) inMemoryQuotes.splice(index, 1);
    return;
  }

  const db = await getDb();
  if (!db) return;

  await db.collection('quotes').deleteOne({ id });
}
