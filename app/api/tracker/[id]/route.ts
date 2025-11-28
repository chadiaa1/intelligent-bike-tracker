// API Route: /api/tracker/[id]/route.ts
// GET tracker data, POST updates

import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: trackerId } = await params;
    const tracker = await db.getTracker(trackerId);

    if (!tracker) {
      return NextResponse.json(
        { success: false, error: 'Tracker not found' },
        { status: 404 }
      );
    }

    // Simulate real-time sensor data
    const sensorData = await db.simulateSensorData(trackerId);

    return NextResponse.json({
      success: true,
      data: {
        tracker,
        sensorData,
      },
    });
  } catch (error) {
    console.error('Error fetching tracker:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: trackerId } = await params;
    const body = await request.json();

    const { action, ...data } = body;

    switch (action) {
      case 'update_location':
        await db.updateTrackerLocation(trackerId, data.location);
        break;
      case 'update_status':
        await db.updateTrackerStatus(trackerId, data.status);
        break;
      case 'arm':
        await db.updateTrackerStatus(trackerId, { isArmed: true });
        break;
      case 'disarm':
        await db.updateTrackerStatus(trackerId, { isArmed: false });
        break;
      default:
        return NextResponse.json(
          { success: false, error: 'Invalid action' },
          { status: 400 }
        );
    }

    const tracker = await db.getTracker(trackerId);

    return NextResponse.json({
      success: true,
      data: tracker,
      message: 'Tracker updated successfully',
    });
  } catch (error) {
    console.error('Error updating tracker:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}