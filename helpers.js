/**
 * ==========================================================
 * Project Aurora
 * Revival Passport
 * Version : 0.1.0
 * Module  : Helpers
 * ==========================================================
 */

/**
 * Returns current timestamp.
 */
function now() {
  return new Date();
}

/**
 * Formats a date into yyyy-MM-dd.
 * @param {Date} date
 * @returns {String}
 */
function formatDate(date) {
  if (!date) return "";

  return Utilities.formatDate(
    new Date(date),
    Session.getScriptTimeZone(),
    "yyyy-MM-dd"
  );
}

/**
 * Returns a UUID.
 */
function generateUUID() {
  return Utilities.getUuid();
}

/**
 * Returns a sheet by name from the Passport Database.
 */
function getDatabaseSheet(sheetName) {

  const ss = SpreadsheetApp.openById(CONFIG.DATABASE.ID);

  return ss.getSheetByName(sheetName);

}

/**
 * Returns header row as array.
 */
function getHeaders(sheet) {

  return sheet
    .getRange(1,1,1,sheet.getLastColumn())
    .getValues()[0];

}

/**
 * Returns header index.
 * Uses header names instead of column numbers.
 */
function findHeader(headers, headerName){

  return headers.indexOf(headerName);

}

/**
 * Returns today's timestamp.
 */
function timestamp(){

  return Utilities.formatDate(
    new Date(),
    Session.getScriptTimeZone(),
    "yyyy-MM-dd HH:mm:ss"
  );

}