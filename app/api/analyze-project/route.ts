import { NextResponse } from 'next/server';
import { analyzeProject, AIAnalysisError } from '@/lib/gemini';

export async function POST(request: Request) {
  try {
    const repoData = await request.json();
    const analysis = await analyzeProject(repoData);
    
    return NextResponse.json(analysis);
  } catch (error) {
    if (error instanceof AIAnalysisError) {
      return NextResponse.json({ error: error.message }, { status: 503 });
    }
    return NextResponse.json({ error: 'Analysis failed' }, { status: 500 });
  }
}
