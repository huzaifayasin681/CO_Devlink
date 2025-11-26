import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { ToggleVisibilitySchema } from '@/lib/validation';
import { updatePortfolioProject } from '@/lib/db';

export async function PUT(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.isAdmin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { id, showInPortfolio } = ToggleVisibilitySchema.parse(body);

    await updatePortfolioProject(id, { showInPortfolio });

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof Error && error.name === 'ZodError') {
      return NextResponse.json({ error: 'Invalid data format' }, { status: 400 });
    }
    return NextResponse.json({ error: 'Failed to toggle visibility' }, { status: 500 });
  }
}
