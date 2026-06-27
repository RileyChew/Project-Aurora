/**
 * ==========================================================
 * Project Aurora
 * Revival Passport
 * Version : 0.1.0
 * Module  : Menu
 * ==========================================================
 */

/**
 * Create Aurora menu when spreadsheet opens
 */
function onOpen() {

  SpreadsheetApp.getUi()
    .createMenu("🧡 Aurora")
    .addItem("System Health Check", "systemHealthCheck")
    .addSeparator()
    .addItem("Sync Revival Method 4.0", "syncRM4")
    .addItem("Sync Revival Method 5.0", "syncRM5")
    .addItem("Sync All Programs", "syncAll")
    .addSeparator()
    .addItem("Open Console", "openConsole")
    .addToUi();

}