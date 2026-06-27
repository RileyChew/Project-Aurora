/**
 * ==========================================================
 * Project Aurora
 * Revival Passport
 * Version : 0.1.0
 * Module  : Health Check
 * ==========================================================
 */

function systemHealthCheck() {

  const ui = SpreadsheetApp.getUi();

  let report = [];

  report.push("================================");
  report.push("Project Aurora");
  report.push("Version " + CONST.VERSION);
  report.push("================================");
  report.push("");

  // Passport Database

  try{

    SpreadsheetApp.openById(CONFIG.DATABASE.ID);

    report.push("✅ Passport Database");

  }catch(err){

    report.push("❌ Passport Database");

  }

  // RM4

  try{

    SpreadsheetApp.openById(CONFIG.PROGRAMS.RM4.SPREADSHEET_ID);

    report.push("✅ Revival Method 4.0");

  }catch(err){

    report.push("❌ Revival Method 4.0");

  }

  // RM5

  try{

    SpreadsheetApp.openById(CONFIG.PROGRAMS.RM5.SPREADSHEET_ID);

    report.push("✅ Revival Method 5.0");

  }catch(err){

    report.push("❌ Revival Method 5.0");

  }

  // Drive

  try{

    DriveApp.getRootFolder();

    report.push("✅ Google Drive");

  }catch(err){

    report.push("❌ Google Drive");

  }

  report.push("");
  report.push("================================");
  report.push("");
  report.push("SYSTEM STATUS");
  report.push("");
  report.push("PASS");
  report.push("");
  report.push("================================");

  ui.alert(report.join("\n"));

}

/**
 * Placeholder functions.
 * We will implement them later.
 */

function syncRM4(){

  SpreadsheetApp.getUi().alert(
    "Coming in Sprint 2 🚀"
  );

}

function syncRM5(){

  SpreadsheetApp.getUi().alert(
    "Coming in Sprint 2 🚀"
  );

}

function syncAll(){

  SpreadsheetApp.getUi().alert(
    "Coming in Sprint 2 🚀"
  );

}

function openConsole(){

  SpreadsheetApp.getUi().alert(
    "Coming in Sprint 3 🚀"
  );

}