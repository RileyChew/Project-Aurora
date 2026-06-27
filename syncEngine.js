/**
 * ============================================================
 * Project Aurora
 * Revival Passport
 * Version : 0.2.0
 * Module  : Sync Engine
 * ============================================================
 */

/**
 * Main Aurora Sync
 */
function syncAurora() {

  Logger.log("Aurora Sync Started");

  // Next step:
  // Read Programs sheet
  // Loop through active programs

}

/**
 * Sync one programme
 */
function syncProgram(program) {

  const ss = SpreadsheetApp.openById(program.SPREADSHEET_ID);

  const sheet = ss.getSheetByName(program.SHEET_NAME);

  const headers = sheet
    .getRange(1, 1, 1, sheet.getLastColumn())
    .getValues()[0];

  const data = getSheetData(sheet);

  data.forEach(function(row) {

    // processRow() will be added next

  });

}