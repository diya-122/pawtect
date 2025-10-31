import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Report from '@/models/Report';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]/route';

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();
    const data = await req.json();

    // Generate a unique report ID
    const reportCount = await Report.countDocuments();
    const reportId = `RPT-${(reportCount + 1).toString().padStart(4, '0')}`;

    const report = new Report({
      ...data,
      reportId,
      reporter: session.user.id,
      status: 'pending',
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    await report.save();

    return NextResponse.json(report);
  } catch (error) {
    console.error('Error creating report:', error);
    return NextResponse.json(
      { error: 'Error creating report' },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status');
    const userId = searchParams.get('userId');

    await dbConnect();

    const query = {
      ...(status && { status }),
      ...(userId && { reporter: userId }),
    };

    const reports = await Report.find(query)
      .populate('reporter', 'name email')
      .populate('assignedShelter', 'name')
      .sort({ createdAt: -1 });

    return NextResponse.json(reports);
  } catch (error) {
    console.error('Error fetching reports:', error);
    return NextResponse.json(
      { error: 'Error fetching reports' },
      { status: 500 }
    );
  }
}