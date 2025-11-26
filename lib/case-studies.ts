import { getDb, isMongoDBConfigured } from './mongodb';

export interface CaseStudy {
  id: string;
  title: string;
  slug: string;
  client: string;
  category: string;
  description: string;
  challenge: string;
  solution: string;
  results: string[];
  techStack: string[];
  images: string[];
  featured: boolean;
  projectUrl?: string;
  githubUrl?: string;
  duration: string;
  teamSize: number;
  createdAt: number;
  published: boolean;
}

const sampleCaseStudies: CaseStudy[] = [
  {
    id: '1',
    title: 'E-Commerce Platform Redesign',
    slug: 'ecommerce-platform-redesign',
    client: 'TechMart',
    category: 'Web Development',
    description: 'Complete redesign and development of a modern e-commerce platform with advanced features.',
    challenge: 'The client had an outdated platform with poor UX, slow performance, and limited scalability.',
    solution: 'Built a modern Next.js application with optimized performance, intuitive UI, and scalable architecture.',
    results: ['300% increase in conversion rate', '50% faster page load times', '5x better mobile experience'],
    techStack: ['Next.js', 'React', 'Node.js', 'MongoDB', 'Stripe', 'AWS'],
    images: [],
    featured: true,
    duration: '3 months',
    teamSize: 4,
    createdAt: Date.now(),
    published: true,
  },
];

export async function getCaseStudies(publishedOnly = true): Promise<CaseStudy[]> {
  if (!isMongoDBConfigured) {
    return publishedOnly ? sampleCaseStudies.filter(c => c.published) : sampleCaseStudies;
  }

  const db = await getDb();
  if (!db) return sampleCaseStudies;

  const query = publishedOnly ? { published: true } : {};
  const studies = await db
    .collection<CaseStudy>('case_studies')
    .find(query)
    .sort({ createdAt: -1 })
    .toArray();

  return studies.length > 0 ? studies : sampleCaseStudies;
}

export async function getCaseStudyBySlug(slug: string): Promise<CaseStudy | null> {
  if (!isMongoDBConfigured) {
    return sampleCaseStudies.find(c => c.slug === slug) || null;
  }

  const db = await getDb();
  if (!db) return sampleCaseStudies.find(c => c.slug === slug) || null;

  const study = await db.collection<CaseStudy>('case_studies').findOne({ slug });
  return study;
}

export async function addCaseStudy(data: Omit<CaseStudy, 'id' | 'createdAt'>): Promise<CaseStudy> {
  const study: CaseStudy = {
    ...data,
    id: Date.now().toString(),
    createdAt: Date.now(),
  };

  if (!isMongoDBConfigured) {
    sampleCaseStudies.push(study);
    return study;
  }

  const db = await getDb();
  if (!db) {
    sampleCaseStudies.push(study);
    return study;
  }

  await db.collection('case_studies').insertOne(study);
  return study;
}

export async function updateCaseStudy(id: string, updates: Partial<CaseStudy>): Promise<void> {
  if (!isMongoDBConfigured) {
    const study = sampleCaseStudies.find(c => c.id === id);
    if (study) Object.assign(study, updates);
    return;
  }

  const db = await getDb();
  if (!db) return;

  await db.collection('case_studies').updateOne({ id }, { $set: updates });
}

export async function deleteCaseStudy(id: string): Promise<void> {
  if (!isMongoDBConfigured) {
    const index = sampleCaseStudies.findIndex(c => c.id === id);
    if (index > -1) sampleCaseStudies.splice(index, 1);
    return;
  }

  const db = await getDb();
  if (!db) return;

  await db.collection('case_studies').deleteOne({ id });
}
