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
 * Returns SyncHistory sheet.
 */
function getSyncHistorySheet() {

  return getDatabase().getSheetByName(CONST.SHEETS.SYNC_HISTORY);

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

/**
 * Returns a configuration value.
 */
function getConfigValue(key) {

  const rows = getSheetData(getSystemConfigSheet());

  for (const row of rows) {

    if (row[0] === key) {

      return row[1];

    }

  }

  return null;

}

/**
 * Updates a configuration value.
 */
function setConfigValue(key, value) {

  const sheet = getSystemConfigSheet();

  const rows = getSheetData(sheet);

  for (let i = 0; i < rows.length; i++) {

    if (rows[i][0] === key) {

      sheet.getRange(i + 2, 2).setValue(value);

      return;

    }

  }

}