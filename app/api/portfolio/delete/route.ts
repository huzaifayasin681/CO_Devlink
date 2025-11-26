import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { DeleteProjectSchema } from '@/lib/validation';
import { deletePortfolioProject } from '@/lib/db';

export async function DELETE(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.isAdmin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { id } = DeleteProjectSchema.parse(body);

    await deletePortfolioProject(id);

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof Error && error.name === 'ZodError') {
      return NextResponse.json({ error: 'Invalid data format' }, { status: 400 });
    }
    return NextResponse.json({ error: 'Failed to delete project' }, { status: 500 });
  }
}
