import { getDb, isMongoDBConfigured } from './mongodb';

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  message: string;
  rating: number;
  image?: string;
  projectType?: string;
  createdAt: number;
  isApproved: boolean;
}

const inMemoryTestimonials: Testimonial[] = [
  {
    id: '1',
    name: 'John Smith',
    role: 'CEO',
    company: 'TechCorp',
    message: 'Devlink delivered an exceptional web application. Their expertise in MERN stack is outstanding!',
    rating: 5,
    projectType: 'Web Development',
    createdAt: Date.now(),
    isApproved: true,
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    role: 'Product Manager',
    company: 'StartupXYZ',
    message: 'Professional team, timely delivery, and excellent communication throughout the project.',
    rating: 5,
    projectType: 'Mobile App',
    createdAt: Date.now(),
    isApproved: true,
  },
];

export async function getTestimonials(approvedOnly = true): Promise<Testimonial[]> {
  if (!isMongoDBConfigured) {
    return approvedOnly ? inMemoryTestimonials.filter(t => t.isApproved) : inMemoryTestimonials;
  }

  const db = await getDb();
  if (!db) return inMemoryTestimonials;

  const query = approvedOnly ? { isApproved: true } : {};
  const testimonials = await db
    .collection<Testimonial>('testimonials')
    .find(query)
    .sort({ createdAt: -1 })
    .toArray();

  return testimonials;
}

export async function addTestimonial(data: Omit<Testimonial, 'id' | 'createdAt' | 'isApproved'>): Promise<Testimonial> {
  const testimonial: Testimonial = {
    ...data,
    id: Date.now().toString(),
    createdAt: Date.now(),
    isApproved: false,
  };

  if (!isMongoDBConfigured) {
    inMemoryTestimonials.push(testimonial);
    return testimonial;
  }

  const db = await getDb();
  if (!db) {
    inMemoryTestimonials.push(testimonial);
    return testimonial;
  }

  await db.collection('testimonials').insertOne(testimonial);
  return testimonial;
}

export async function updateTestimonialStatus(id: string, isApproved: boolean): Promise<void> {
  if (!isMongoDBConfigured) {
    const testimonial = inMemoryTestimonials.find(t => t.id === id);
    if (testimonial) testimonial.isApproved = isApproved;
    return;
  }

  const db = await getDb();
  if (!db) return;

  await db.collection('testimonials').updateOne({ id }, { $set: { isApproved } });
}

export async function deleteTestimonial(id: string): Promise<void> {
  if (!isMongoDBConfigured) {
    const index = inMemoryTestimonials.findIndex(t => t.id === id);
    if (index > -1) inMemoryTestimonials.splice(index, 1);
    return;
  }

  const db = await getDb();
  if (!db) return;

  await db.collection('testimonials').deleteOne({ id });
}
