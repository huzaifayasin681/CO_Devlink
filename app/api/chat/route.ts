import { NextResponse } from 'next/server';
import { chatWithAssistant, AIAnalysisError } from '@/lib/gemini';

async function getGitHubContext() {
  const username = process.env.GITHUB_USERNAME;
  if (!username) return '';

  try {
    const res = await fetch(`https://api.github.com/users/${username}/repos`, {
      next: { revalidate: 3600 }
    });
    
    if (!res.ok) return '';
    
    const repos = await res.json();
    const portfolioRepos = repos.filter((r: any) => r.topics?.includes('portfolio'));
    
    const projectsList = portfolioRepos.map((r: any) => 
      `- ${r.name}: ${r.description || 'No description'} (${r.language || 'N/A'})`
    ).join('\n');
    
    return `\n\nDevlink's Portfolio Projects from GitHub:\n${projectsList}`;
  } catch {
    return '';
  }
}

export async function POST(request: Request) {
  try {
    const { message } = await request.json();
    
    const githubContext = await getGitHubContext();
    
    const CONTEXT = `
Devlink is a modern web development agency specializing in:
- Web Development (React, Next.js, TypeScript)
- Mobile App Development (Flutter, React Native)
- MERN Stack Solutions
- Backend & API Development

We deliver end-to-end software solutions with focus on quality, scalability, and innovation.${githubContext}
`;
    
    const response = await chatWithAssistant(message, CONTEXT);
    
    return NextResponse.json({ response });
  } catch (error) {
    if (error instanceof AIAnalysisError) {
      return NextResponse.json({ response: 'Sorry, AI service is temporarily unavailable.' }, { status: 200 });
    }
    return NextResponse.json({ response: 'Sorry, I encountered an error.' }, { status: 200 });
  }
}
