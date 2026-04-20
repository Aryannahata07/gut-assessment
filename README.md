# Gut & Inflammation Assessment App

A premium, modern React + Vite application for capturing client health data, scoring their symptoms, and categorizing their gut health. 

## Design & Tech Stack
- **React & Vite**: Super fast single-page application.
- **Tailwind CSS**: Custom color palette (`nature` theme) for a premium, clean, medical/aesthetic look.
- **Framer Motion**: Smooth page transitions and dynamic micro-animations.
- **Lucide React**: Crisp, modern typography icons.

## Google Sheets Integration

To save assessment data directly to a Google Sheet so your client can review all entries, follow these steps:

1. **Create a Google Sheet**: 
   Go to [Google Sheets](https://sheets.google.com) and create a new spreadsheet named "Gut Assessment Submissions".
2. **Add Header Row**:
   In row 1, add these exact columns: `Timestamp`, `Name`, `Phone`, `Age`, `ResultType`, `ConsultDoctor`, `s1`, `s2_1`, `s2_2`, `s3_1`, `s3_2`, `s3_3`, `s4`, `s5`, `s6`, `s7`, `s8_1`, `s8_2`, `s9`, `s10`.
3. **Open Apps Script**:
   Go to `Extensions` > `Apps Script`.
4. **Paste the Code**:
   Replace the default code with:
   ```javascript
   function doPost(e) {
     var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
     var data = e.parameter;
     sheet.appendRow([
       new Date(),
       data.Name,
       data.Phone,
       data.Age,
       data.ResultType,
       data.ConsultDoctor,
       data.s1, data.s2_1, data.s2_2, 
       data.s3_1, data.s3_2, data.s3_3, 
       data.s4, data.s5, data.s6, 
       data.s7, data.s8_1, data.s8_2, 
       data.s9, data.s10
     ]);
     return ContentService.createTextOutput("Success").setMimeType(ContentService.MimeType.TEXT);
   }
   ```
5. **Deploy**:
   - Click `Deploy` > `New Deployment`.
   - Select type: `Web app`.
   - Execute as: `Me`.
   - Who has access: `Anyone`. (IMPORTANT: Must be "Anyone" so the website can send data without login).
   - Click `Deploy` and authorize the permissions.
   - Copy the "**Web app URL**".
6. **Update the App**:
   - Open `src/App.jsx`.
   - Find line `const GOOGLE_SCRIPT_URL = "YOUR_GOOGLE_SCRIPT_WEB_APP_URL_HERE";` (line ~6).
   - Replace the string with your copied Web app URL.

## Running Locally

1. Run `npm install`
2. Run `npm run dev`
3. Open the `localhost` link provided in your terminal.
