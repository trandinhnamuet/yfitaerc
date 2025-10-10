import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    // Parse JSON data from request
    const formData = await request.json();
    
    // Validate required fields
    if (!formData.fullName || !formData.emailAddress || !formData.interest || !formData.monthlySpend) {
      return NextResponse.json(
        { status: 'error', message: 'Missing required fields' },
        { status: 400 }
      );
    }

  // Replace with your actual Google Apps Script URL
  const googleScriptUrl = 'https://script.google.com/macros/s/AKfycbwzqPAHBWouNT3Gpd0Y-exTuQD6zqlmv3BpHNhMJa2R-eAbbdkbLzVJ_gwgxsD7oJST/exec';
    
    // Send data to Google Apps Script
    const response = await fetch(googleScriptUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      // Try to parse response as JSON
      let result;
      try {
        result = await response.json();
      } catch {
        // If not JSON, assume success
        result = { status: 'success', message: 'Data submitted successfully' };
      }
      
      return NextResponse.json(result);
    } else {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { status: 'error', message: 'Failed to submit form data' },
      { status: 500 }
    );
  }
}

// Handle OPTIONS request for CORS
export async function OPTIONS(request: NextRequest) {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}