import { NextResponse } from 'next/server';
import { getDb, isMongoDBConfigured } from '@/lib/mongodb';

export async function GET() {
  try {
    if (!isMongoDBConfigured) {
      return NextResponse.json({
        status: 'warning',
        message: 'MongoDB not configured - using in-memory storage',
        configured: false,
      });
    }

    const db = await getDb();
    
    if (!db) {
      return NextResponse.json({
        status: 'error',
        message: 'Failed to connect to MongoDB',
        configured: true,
        connected: false,
      });
    }

    const collections = await db.listCollections().toArray();
    const collectionNames = collections.map(c => c.name);

    const counts = {
      testimonials: await db.collection('testimonials').countDocuments(),
      quotes: await db.collection('quotes').countDocuments(),
      guestbook: await db.collection('guestbook').countDocuments(),
      portfolio: await db.collection('portfolio').countDocuments(),
    };

    return NextResponse.json({
      status: 'success',
      message: 'MongoDB connected successfully',
      configured: true,
      connected: true,
      database: 'devlink',
      collections: collectionNames,
      counts,
    });
  } catch (error: any) {
    return NextResponse.json({
      status: 'error',
      message: error.message,
      configured: isMongoDBConfigured,
      connected: false,
    }, { status: 500 });
  }
}
