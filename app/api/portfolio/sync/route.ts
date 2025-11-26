import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { getPortfolioProjects, setPortfolioProjects } from '@/lib/db';

export async function POST() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.isAdmin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const username = process.env.GITHUB_USERNAME;
  const topic = process.env.PORTFOLIO_TOPIC || 'portfolio';

  if (!username) {
    return NextResponse.json({ error: 'GitHub username not configured' }, { status: 500 });
  }

  try {
    const headers: HeadersInit = {
      Accept: 'application/vnd.github.v3+json',
    };

    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `token ${process.env.GITHUB_TOKEN}`;
    }

    const res = await fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`, {
      headers,
      next: { revalidate: 0 },
    });

    if (!res.ok) {
      return NextResponse.json({ error: 'Failed to fetch repositories' }, { status: res.status });
    }

    const allRepos = await res.json();
    const portfolioRepos = allRepos.filter((repo: any) => repo.topics?.includes(topic));

    const existingProjects = await getPortfolioProjects();
    const existingMap = new Map(existingProjects.map((p) => [p.id, p]));

    const projects = portfolioRepos.map((repo: any) => {
      const existing = existingMap.get(repo.id);
      return {
        id: repo.id,
        name: existing?.name || repo.name,
        description: existing?.description || repo.description,
        url: repo.html_url,
        homepage: repo.homepage,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        language: repo.language,
        topics: repo.topics,
        updated: repo.updated_at,
        isPrivate: repo.private,
        showInPortfolio: existing?.showInPortfolio !== undefined ? existing.showInPortfolio : true,
      };
    });

    await setPortfolioProjects(projects);

    return NextResponse.json({
      success: true,
      synced: projects.length,
      total: allRepos.length,
      projects,
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to sync repositories' }, { status: 500 });
  }
}
