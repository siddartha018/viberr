import { NextRequest, NextResponse } from 'next/server';

// Replace these URLs with your actual Google Apps Script Web App URLs
const SHEET_ENDPOINTS: Record<string, string> = {
  sheet1: 'https://script.google.com/macros/s/AKfycbx2lSsvS8pPBBiPDzsCe0YMdcGX-oL1z_cZyxYnt4GMiO2XCLhdzSb6WVXWwnJFlCmO/exec',
  sheet2: 'https://script.google.com/macros/s/AKfycbxgBtdB7SjDm_zalbEcuTiqwvdYR6hLS9AWlhttfIP8VkC4Av5dMQBCYlJq_kohXeYqMA/exec',
  sheet3: 'https://script.google.com/macros/s/AKfycbz9JpPacdAkQ74GXjbc2o6vWj8tlCiIMEQ75DkBEqoKYfgQtj056cTzkhN7tvsC16oh/exec',
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { sheet, ...data } = body;
    if (!sheet || !SHEET_ENDPOINTS[sheet]) {
      return NextResponse.json({ error: 'Invalid or missing sheet identifier.' }, { status: 400 });
    }
    const endpoint = SHEET_ENDPOINTS[sheet];
    console.log('Posting to:', endpoint);
    console.log('Payload:', data);
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const text = await response.text();
    let result;
    try {
      result = JSON.parse(text);
    } catch {
      result = { raw: text };
    }
    console.log('Google Script response:', result);
    return NextResponse.json(result, { status: response.status });
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json({ error: 'Failed to post to Google Sheet', details: String(error) }, { status: 500 });
  }
} 