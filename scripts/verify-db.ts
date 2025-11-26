import { getDb } from '../lib/mongodb';

async function verifyDatabase() {
  console.log('🔍 Verifying MongoDB Connection and Collections...\n');

  try {
    const db = await getDb();
    
    if (!db) {
      console.error('❌ Failed to connect to MongoDB');
      return;
    }

    console.log('✅ MongoDB Connected Successfully!\n');

    const collections = await db.listCollections().toArray();
    console.log('📦 Collections in database:');
    collections.forEach(col => console.log(`   - ${col.name}`));
    console.log('');

    const testimonials = await db.collection('testimonials').countDocuments();
    console.log(`📝 Testimonials: ${testimonials} documents`);

    const quotes = await db.collection('quotes').countDocuments();
    console.log(`💼 Quote Requests: ${quotes} documents`);

    const guestbook = await db.collection('guestbook').countDocuments();
    console.log(`💬 Guestbook Entries: ${guestbook} documents`);

    const portfolio = await db.collection('portfolio').countDocuments();
    console.log(`🎨 Portfolio Projects: ${portfolio} documents`);

    console.log('\n✅ Database verification complete!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

verifyDatabase();
