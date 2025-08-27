import { kv } from '@vercel/kv';
import { NextRequest, NextResponse } from 'next/server';
import type { Activity } from '@/types';

const ACTIVITIES_KEY = 'kanban:activities';

export async function GET() {
  try {
    const activities = await kv.get<Activity[]>(ACTIVITIES_KEY) || [];
    return NextResponse.json(activities);
  } catch (error) {
    console.error('Error fetching activities:', error);
    return NextResponse.json({ error: 'Failed to fetch activities' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const activities: Activity[] = await request.json();
    await kv.set(ACTIVITIES_KEY, activities);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error saving activities:', error);
    return NextResponse.json({ error: 'Failed to save activities' }, { status: 500 });
  }
}