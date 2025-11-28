// API Route: /api/alerts/route.ts
// GET all alerts, POST new alert

import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const trackerId = searchParams.get('trackerId');
    const limit = searchParams.get('limit');
    const unreadOnly = searchParams.get('unreadOnly') === 'true';

    if (!trackerId) {
      return NextResponse.json(
        { success: false, error: 'trackerId is required' },
        { status: 400 }
      );
    }

    let alerts;
    if (unreadOnly) {
      alerts = await db.getUnreadAlerts(trackerId);
    } else {
      alerts = await db.getAlerts(trackerId, limit ? parseInt(limit) : undefined);
    }

    return NextResponse.json({
      success: true,
      data: alerts,
      count: alerts.length,
    });
  } catch (error) {
    console.error('Error fetching alerts:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const alert = await request.json();
    const createdAlert = await db.createAlert({
      ...alert,
      id: `alert-${Date.now()}`,
      timestamp: new Date().toISOString(),
      isRead: false,
      isResolved: false,
    });

    return NextResponse.json({
      success: true,
      data: createdAlert,
      message: 'Alert created successfully',
    });
  } catch (error) {
    console.error('Error creating alert:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}