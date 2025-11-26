import { NextResponse } from 'next/server';
import { getPortfolioProjects } from '@/lib/db';

export async function GET() {
  try {
    const portfolioProjects = await getPortfolioProjects();
    const visibleProjects = portfolioProjects.filter((p) => p.showInPortfolio !== false);
    return NextResponse.json(visibleProjects);
  } catch (error) {
    return NextResponse.json([], { status: 200 });
  }
}
