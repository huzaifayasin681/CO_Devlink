import { getDb, isMongoDBConfigured } from './mongodb';

export interface GuestbookEntry {
  id: string;
  name: string;
  message: string;
  timestamp: number;
}

export interface PortfolioProject {
  id: number;
  name: string;
  description: string | null;
  url: string;
  stars: number;
  forks: number;
  language: string | null;
  topics: string[];
  updated: string;
  isPrivate: boolean;
  showInPortfolio: boolean;
}

export async function getGuestbookEntries(): Promise<GuestbookEntry[]> {
  if (!isMongoDBConfigured) {
    throw new Error('MongoDB not configured');
  }
  
  const db = await getDb();
  if (!db) {
    throw new Error('Database connection failed');
  }
  
  const entries = await db
    .collection<GuestbookEntry>('guestbook')
    .find()
    .sort({ timestamp: -1 })
    .toArray();
  return entries;
}

export async function addGuestbookEntry(name: string, message: string): Promise<GuestbookEntry> {
  if (!isMongoDBConfigured) {
    throw new Error('MongoDB not configured');
  }
  
  const db = await getDb();
  if (!db) {
    throw new Error('Database connection failed');
  }
  
  const entry: GuestbookEntry = {
    id: Date.now().toString(),
    name,
    message,
    timestamp: Date.now(),
  };
  await db.collection('guestbook').insertOne(entry);
  return entry;
}

export async function getPortfolioProjects(): Promise<PortfolioProject[]> {
  if (!isMongoDBConfigured) {
    throw new Error('MongoDB not configured');
  }
  
  const db = await getDb();
  if (!db) {
    throw new Error('Database connection failed');
  }
  
  const projects = await db
    .collection<PortfolioProject>('portfolio')
    .find()
    .toArray();
  return projects;
}

export async function setPortfolioProjects(projects: PortfolioProject[]): Promise<void> {
  if (!isMongoDBConfigured) {
    throw new Error('MongoDB not configured');
  }
  
  const db = await getDb();
  if (!db) {
    throw new Error('Database connection failed');
  }
  
  await db.collection('portfolio').deleteMany({});
  if (projects.length > 0) {
    await db.collection('portfolio').insertMany(projects);
  }
}

export async function addPortfolioProjects(projects: PortfolioProject[]): Promise<void> {
  if (!isMongoDBConfigured) {
    throw new Error('MongoDB not configured');
  }
  
  const db = await getDb();
  if (!db) {
    throw new Error('Database connection failed');
  }
  
  if (projects.length > 0) {
    await db.collection('portfolio').insertMany(projects);
  }
}

export async function updatePortfolioProject(id: number, updates: Partial<PortfolioProject>): Promise<void> {
  if (!isMongoDBConfigured) {
    throw new Error('MongoDB not configured');
  }
  
  const db = await getDb();
  if (!db) {
    throw new Error('Database connection failed');
  }
  
  await db.collection('portfolio').updateOne({ id }, { $set: updates });
}

export async function deletePortfolioProject(id: number): Promise<void> {
  if (!isMongoDBConfigured) {
    throw new Error('MongoDB not configured');
  }
  
  const db = await getDb();
  if (!db) {
    throw new Error('Database connection failed');
  }
  
  await db.collection('portfolio').deleteOne({ id });
}
