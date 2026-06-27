/**
 * ==========================================================
 * Project Aurora
 * Revival Passport
 * Version : 0.2.0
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

/**
 * Pads a number with leading zeros.
 */
function padNumber(number, length) {

  return String(number).padStart(length, "0");

}

/**
 * Generates the next Client ID.
 */
function generateClientID() {

  const prefix = getConfigValue("ClientPrefix");

  const nextId = Number(getConfigValue("NextClientID"));

  const clientId = prefix + padNumber(nextId, 6);

  setConfigValue("NextClientID", nextId + 1);

  return clientId;

}

/**
 * Generates the next Journey ID.
 */
function generateJourneyID() {

  const prefix = getConfigValue("JourneyPrefix");

  const nextId = Number(getConfigValue("NextJourneyID"));

  const journeyId = prefix + padNumber(nextId, 6);

  setConfigValue("NextJourneyID", nextId + 1);

  return journeyId;

}

/**
 * Returns true if value is blank.
 */
function isBlank(value) {

  return value === null ||
         value === undefined ||
         value === "";

}