// API Route: /api/alerts/[id]/route.ts
// PATCH alert (mark as read/resolved), DELETE alert

import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: alertId } = await params;
    const body = await request.json();
    const { action } = body;

    switch (action) {
      case 'mark_read':
        await db.markAlertAsRead(alertId);
        break;
      case 'resolve':
        await db.resolveAlert(alertId);
        break;
      default:
        return NextResponse.json(
          { success: false, error: 'Invalid action' },
          { status: 400 }
        );
    }

    return NextResponse.json({
      success: true,
      message: 'Alert updated successfully',
    });
  } catch (error) {
    console.error('Error updating alert:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}