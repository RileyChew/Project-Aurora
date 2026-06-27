/**
 * ============================================================
 * Project Aurora
 * Revival Passport
 * Version : 0.2.0
 * Module  : Client Service
 * ============================================================
 */
function generateClientID() {

  const prefix = getConfigValue("ClientPrefix") || "CL";

  const nextId = Number(getConfigValue("NextClientID") || 1);

  const clientId =
    prefix + String(nextId).padStart(6, "0");

  setConfigValue(
    "NextClientID",
    nextId + 1
  );

  return clientId;

}

function findClient(client) {

  const rows = getSheetData(getClientsSheet());

  const email = String(client.email || "")
    .trim()
    .toLowerCase();

  for (let i = 0; i < rows.length; i++) {

    const existingEmail =
      String(rows[i][2] || "")
      .trim()
      .toLowerCase();

    if (existingEmail === email) {

      return {
        clientId: rows[i][0],
        row: i + 2,
        data: rows[i]
      };

    }

  }

  return null;

}

function createClient(client) {

  const sheet = getClientsSheet();

  const clientId = generateClientID();

  sheet.appendRow([
    clientId,                        // ClientID
    "",                              // PassportID
    client.email || "",
    client.fullName || "",
    client.phone || "",
    client.gender || "",
    client.birthDate || "",
    client.country || "",
    client.profilePictureId || "",
    "",                              // PassportIssuedDate
    "",                              // LatestProgram
    "Pending",                       // PassportStatus
    timestamp(),                     // CreatedDate
    timestamp(),                     // UpdatedDate
    timestamp()                      // LastSynced
  ]);

  return clientId;

}

function updateClient(clientId, client) {

  const sheet = getClientsSheet();

  const rows = getSheetData(sheet);

  for (let i = 0; i < rows.length; i++) {

    if (rows[i][0] == clientId) {

      sheet.getRange(i + 2, 3).setValue(client.email || "");
      sheet.getRange(i + 2, 4).setValue(client.fullName || "");
      sheet.getRange(i + 2, 5).setValue(client.phone || "");
      sheet.getRange(i + 2, 6).setValue(client.gender || "");
      sheet.getRange(i + 2, 7).setValue(client.birthDate || "");
      sheet.getRange(i + 2, 8).setValue(client.country || "");
      sheet.getRange(i + 2, 9).setValue(client.profilePictureId || "");

      sheet.getRange(i + 2, 14).setValue(timestamp());

      sheet.getRange(i + 2, 15).setValue(timestamp());

      return;

    }

  }

}