// Google Apps Script for handling form submissions
// Deploy this as a web app with "Execute as: Me" and "Who has access: Anyone"

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Sheet1');
    var data;
    
    // Handle both JSON and form data
    if (e.postData.type === 'application/json') {
      // JSON data from API
      data = JSON.parse(e.postData.contents);
    } else {
      // Form data from HTML form
      data = e.parameter;
    }
    
    // Add timestamp and data to sheet
    var timestamp = new Date();
    sheet.appendRow([
      timestamp,
      data.fullName || '',
      data.phoneNumber || '',
      data.emailAddress || '',
      data.interest || '',
      data.monthlySpend || ''
    ]);
    
    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({ 
        status: 'success', 
        message: 'Data added successfully' 
      }))
      .setMimeType(ContentService.MimeType.JSON)
      .setHeaders({
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST',
        'Access-Control-Allow-Headers': 'Content-Type'
      });
      
  } catch (error) {
    // Return error response
    return ContentService
      .createTextOutput(JSON.stringify({ 
        status: 'error', 
        message: 'Error: ' + error.toString() 
      }))
      .setMimeType(ContentService.MimeType.JSON)
      .setHeaders({
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST',
        'Access-Control-Allow-Headers': 'Content-Type'
      });
  }
}

function doGet(e) {
  // Handle preflight requests and form submissions
  return ContentService
    .createTextOutput('Contact form received successfully!')
    .setHeaders({
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, GET',
      'Access-Control-Allow-Headers': 'Content-Type'
    });
}