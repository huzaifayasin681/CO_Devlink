import { NextResponse } from 'next/server';
import { getEntries, addEntry } from '@/lib/kv';

export async function GET() {
  try {
    const entries = await getEntries();
    return NextResponse.json(entries);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch entries' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { name, message } = await request.json();

    if (!name || !message) {
      return NextResponse.json({ error: 'Name and message are required' }, { status: 400 });
    }

    if (name.length > 50 || message.length > 500) {
      return NextResponse.json({ error: 'Name or message too long' }, { status: 400 });
    }

    const entry = await addEntry(name, message);
    return NextResponse.json(entry, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to add entry' }, { status: 500 });
  }
}
