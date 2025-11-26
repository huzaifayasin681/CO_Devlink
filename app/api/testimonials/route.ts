import { NextResponse } from 'next/server';
import { getTestimonials, addTestimonial } from '@/lib/testimonials';

export async function GET() {
  try {
    const testimonials = await getTestimonials(true);
    return NextResponse.json(testimonials);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch testimonials' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { name, role, company, message, rating, image, projectType } = data;

    if (!name || !message || !rating) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    if (rating < 1 || rating > 5) {
      return NextResponse.json({ error: 'Rating must be between 1 and 5' }, { status: 400 });
    }

    const testimonial = await addTestimonial({
      name,
      role: role || '',
      company: company || '',
      message,
      rating,
      image,
      projectType,
    });

    return NextResponse.json(testimonial, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to add testimonial' }, { status: 500 });
  }
}
