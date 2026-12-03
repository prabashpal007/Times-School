import { NextRequest, NextResponse } from 'next/server';
import { Prisma } from '@prisma/client';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { sendMail } from '@/lib/email';
import { escapeHtml, isValidEmail } from '@/lib/security';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (!process.env.DATABASE_URL) {
      return NextResponse.json([]);
    }

    const { prisma } = await import('@/lib/prisma');
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status') || '';

    const where: Prisma.ApplicationWhereInput = {};
    if (status && status !== 'all') {
      where.status = status;
    }

    const applications = await prisma.application.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(applications);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch applications' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const { fullName, email, phone, program, message } = data;

    if (!fullName || !email || !phone || !program) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    if (!isValidEmail(email)) {
      return NextResponse.json({ error: 'Invalid email address format' }, { status: 400 });
    }

    if (!process.env.DATABASE_URL) {
      return NextResponse.json(
        {
          id: `mock-app-${Date.now()}`,
          fullName,
          email,
          phone,
          program,
          message: message || null,
          status: 'pending',
          createdAt: new Date().toISOString(),
        },
        { status: 201 }
      );
    }

    const { prisma } = await import('@/lib/prisma');
    const application = await prisma.application.create({
      data: {
        fullName,
        email,
        phone,
        program,
        message,
        status: 'pending',
      },
    });

    try {
      const safeFullName = escapeHtml(fullName);
      const safeProgram = escapeHtml(program);

      await sendMail({
        to: email,
        subject: 'Application Received - Times School',
        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
            <h2 style="color: #0A1628;">Application Received</h2>
            <p>Dear ${safeFullName},</p>
            <p>Thank you for applying for the <strong>${safeProgram}</strong> program at Times School, Ramnagar, Mirchaiya, Siraha.</p>
            <p>Our admissions desk will review your credentials and contact you within the next 2-3 business days.</p>
            <p>If you have any urgent queries, feel free to call us at +977 1-4112252.</p>
            <br/>
            <p>Best regards,</p>
            <p><strong>Admissions Team</strong><br/>Times School</p>
          </div>
        `,
      });
    } catch (emailErr) {
      console.error('Failed to send confirmation email:', emailErr);
    }

    return NextResponse.json(application, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to submit application' }, { status: 500 });
  }
}
