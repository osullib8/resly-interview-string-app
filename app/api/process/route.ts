import { NextRequest, NextResponse } from 'next/server';
import { svc } from '../../../service';
import log from '../../../logger';

// Handle POST request
export async function POST(request: NextRequest) {
  console.log('POST request received');
  
  try {
    var body = await request.json();
    console.log('Request body:', body);
    
    var inputStr = body.str;
    
    if (!inputStr) {
      console.log('No input provided');
      return NextResponse.json({ success: false, error: 'No input' }, { status: 400 });
    }

    log.info('Processing string: ' + inputStr);
    
    // Call the service method (which is empty and needs to be implemented)
    var result = svc.doTheStringThing(inputStr);
    
    console.log('Result:', result);
    
    // Save to database
    svc.savedata(inputStr, result);
    
    log.info('Processing complete');
    
    return NextResponse.json({ 
      success: true, 
      result: result,
      original: inputStr
    });
    
  } catch (e) {
    console.log('Error in POST:', e);
    log.error('Error processing request: ' + e);
    return NextResponse.json({ success: false, error: 'Server error' }, { status: 500 });
  }
}

// Handle GET request - return history
export async function GET(request: NextRequest) {
  console.log('GET request received');
  
  try {
    var history = svc.getall();
    log.info('Returning history');
    
    return NextResponse.json({ 
      success: true, 
      history: history 
    });
    
  } catch (e) {
    console.log('Error in GET:', e);
    return NextResponse.json({ success: false, error: 'Server error' }, { status: 500 });
  }
}

