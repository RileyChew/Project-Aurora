/**
 * ==========================================================
 * Project Aurora
 * Revival Passport
 * Version : 0.1.0
 * Module  : Database
 * ==========================================================
 */

/**
 * Opens the Revival Passport Database.
 */
function getDatabase() {

  return SpreadsheetApp.openById(CONFIG.DATABASE.ID);

}

/**
 * Returns all clients.
 */
function getClientsSheet() {

  return getDatabase().getSheetByName(CONST.SHEETS.CLIENTS);

}

/**
 * Returns JourneyRecords sheet.
 */
function getJourneySheet() {

  return getDatabase().getSheetByName(CONST.SHEETS.JOURNEYS);

}

/**
 * Returns ActivityLog sheet.
 */
function getActivitySheet() {

  return getDatabase().getSheetByName(CONST.SHEETS.ACTIVITY_LOG);

}

/**
 * Returns OTP sheet.
 */
function getOTPSheet() {

  return getDatabase().getSheetByName(CONST.SHEETS.OTP);

}

/**
 * Returns Field Mapping sheet.
 */
function getFieldMappingSheet() {

  return getDatabase().getSheetByName(CONST.SHEETS.FIELD_MAPPING);

}

/**
 * Returns SystemConfig sheet.
 */
function getSystemConfigSheet() {

  return getDatabase().getSheetByName(CONST.SHEETS.SYSTEM_CONFIG);

}

/**
 * Reads every row except headers.
 */
function getSheetData(sheet){

  const lastRow = sheet.getLastRow();

  if(lastRow < 2){

    return [];

  }

  return sheet
    .getRange(
      2,
      1,
      lastRow-1,
      sheet.getLastColumn()
    )
    .getValues();

}