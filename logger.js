/**
 * ==========================================================
 * Project Aurora
 * Revival Passport
 * Version : 0.1.0
 * Module  : Logger
 * ==========================================================
 */

/**
 * Write an entry into ActivityLog
 *
 * @param {string} level INFO | WARNING | ERROR
 * @param {string} module Module name
 * @param {string} action Action performed
 * @param {string} message Details
 */
function logActivity(level, module, action, message) {

  try {

    const sheet = getDatabaseSheet(CONST.SHEETS.ACTIVITY_LOG);

    sheet.appendRow([
      timestamp(),
      level,
      module,
      action,
      message
    ]);

  } catch(err) {

    Logger.log(err);

  }

}

/**
 * Log information
 */
function logInfo(module, action, message){

  logActivity(
    "INFO",
    module,
    action,
    message
  );

}

/**
 * Log warning
 */
function logWarning(module, action, message){

  logActivity(
    "WARNING",
    module,
    action,
    message
  );

}

/**
 * Log error
 */
function logError(module, action, error){

  logActivity(
    "ERROR",
    module,
    action,
    error.toString()
  );

}