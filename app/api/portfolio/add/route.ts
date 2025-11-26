import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { AddReposSchema } from '@/lib/validation';
import { getPortfolioProjects, addPortfolioProjects } from '@/lib/db';

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.isAdmin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { repos } = AddReposSchema.parse(body);

    const portfolioProjects = await getPortfolioProjects();
    const existingIds = new Set(portfolioProjects.map((p) => p.id));

    const newProjects = repos.filter((r: any) => !existingIds.has(r.id)).map((repo: any) => ({
      id: repo.id,
      name: repo.name,
      description: repo.description || null,
      url: repo.html_url,
      stars: repo.stargazers_count || 0,
      forks: repo.forks_count || 0,
      language: repo.language || null,
      topics: repo.topics || [],
      updated: repo.updated_at,
      isPrivate: repo.private || false,
      showInPortfolio: true,
    }));

    await addPortfolioProjects(newProjects);

    return NextResponse.json({ success: true, added: newProjects.length });
  } catch (error) {
    if (error instanceof Error && error.name === 'ZodError') {
      return NextResponse.json({ error: 'Invalid data format' }, { status: 400 });
    }
    return NextResponse.json({ error: 'Failed to add projects' }, { status: 500 });
  }
}
