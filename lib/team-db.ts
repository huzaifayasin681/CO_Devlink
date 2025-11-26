import { getDb, isMongoDBConfigured } from './mongodb';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  skills: string[];
  image?: string;
  social?: {
    github?: string;
    linkedin?: string;
    twitter?: string;
  };
}

const sampleTeam: TeamMember[] = [
  {
    id: '1',
    name: 'Huzaifa Yasin',
    role: 'Full Stack Developer & Founder',
    bio: 'Expert in MERN stack with 5+ years of experience.',
    skills: ['React', 'Node.js', 'MongoDB', 'TypeScript'],
  },
];

export async function getTeamMembers(): Promise<TeamMember[]> {
  if (!isMongoDBConfigured) {
    return sampleTeam;
  }

  const db = await getDb();
  if (!db) return sampleTeam;

  const members = await db.collection<TeamMember>('team').find().toArray();
  return members.length > 0 ? members : sampleTeam;
}

export async function addTeamMember(data: Omit<TeamMember, 'id'>): Promise<TeamMember> {
  const member: TeamMember = {
    ...data,
    id: Date.now().toString(),
  };

  if (!isMongoDBConfigured) {
    sampleTeam.push(member);
    return member;
  }

  const db = await getDb();
  if (!db) {
    sampleTeam.push(member);
    return member;
  }

  await db.collection('team').insertOne(member);
  return member;
}

export async function updateTeamMember(id: string, updates: Partial<TeamMember>): Promise<void> {
  if (!isMongoDBConfigured) {
    const member = sampleTeam.find(m => m.id === id);
    if (member) Object.assign(member, updates);
    return;
  }

  const db = await getDb();
  if (!db) return;

  await db.collection('team').updateOne({ id }, { $set: updates });
}

export async function deleteTeamMember(id: string): Promise<void> {
  if (!isMongoDBConfigured) {
    const index = sampleTeam.findIndex(m => m.id === id);
    if (index > -1) sampleTeam.splice(index, 1);
    return;
  }

  const db = await getDb();
  if (!db) return;

  await db.collection('team').deleteOne({ id });
}
