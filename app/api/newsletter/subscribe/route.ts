import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const { email } = data;

    if (!email) {
      return NextResponse.json({ error: 'Missing email' }, { status: 400 });
    }

    if (!process.env.DATABASE_URL) {
      return NextResponse.json(
        {
          id: `mock-sub-${Date.now()}`,
          email,
          active: true,
          subscribedAt: new Date().toISOString(),
        },
        { status: 201 }
      );
    }

    const { prisma } = await import('@/lib/prisma');
    const existing = await prisma.newsletterSubscriber.findUnique({
      where: { email },
    });

    if (existing) {
      if (!existing.active) {
        const updated = await prisma.newsletterSubscriber.update({
          where: { email },
          data: { active: true },
        });
        return NextResponse.json(updated);
      }
      return NextResponse.json({ message: 'Already subscribed' }, { status: 200 });
    }

    const subscriber = await prisma.newsletterSubscriber.create({
      data: {
        email,
        active: true,
      },
    });

    return NextResponse.json(subscriber, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to subscribe' }, { status: 500 });
  }
}
