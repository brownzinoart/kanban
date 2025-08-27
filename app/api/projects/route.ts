import { kv } from '@vercel/kv';
import { NextRequest, NextResponse } from 'next/server';
import type { Project } from '@/types';

const PROJECTS_KEY = 'kanban:projects';

export async function GET() {
  try {
    const projects = await kv.get<Project[]>(PROJECTS_KEY) || [];
    return NextResponse.json(projects);
  } catch (error) {
    console.error('Error fetching projects:', error);
    return NextResponse.json({ error: 'Failed to fetch projects' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const projects: Project[] = await request.json();
    await kv.set(PROJECTS_KEY, projects);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error saving projects:', error);
    return NextResponse.json({ error: 'Failed to save projects' }, { status: 500 });
  }
}