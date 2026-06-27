/**
 * ============================================================
 * Project Aurora
 * Revival Passport
 * Version : 0.2.0
 * Module  : Journey Service
 * ============================================================
 */

function createJourney(clientId, journey) {

  const sheet = getJourneySheet();

  const journeyId = generateJourneyID();

  const startWeight = Number(journey.startWeight || 0);
  const endWeight = Number(journey.endWeight || 0);

  const weightLossKg =
    startWeight && endWeight
      ? startWeight - endWeight
      : "";

  const weightLossPercent =
    startWeight && endWeight
      ? ((startWeight - endWeight) / startWeight * 100).toFixed(1)
      : "";

  sheet.appendRow([

    journeyId,                         // JourneyID
    clientId,                          // ClientID
    journey.program,

    journey.sourceProgram || journey.program,                 // SourceProgram
    journey.sourceSpreadsheet || "",                                // SourceSpreadsheet
    journey.sourceRow || "",                                // SourceRow

    "",                                // ProgramStartDate
    journey.completionDate,

    "Completed",

    timestamp(),

    startWeight,
    endWeight,

    weightLossKg,
    weightLossPercent,

    journey.bmi,
    journey.height,

    "",

    journey.beforePictureId,
    journey.afterPictureId,

    journey.nutritionistNotes,

    timestamp(),
    timestamp(),
    timestamp()

  ]);

  return journeyId;

}

function updateJourney(journeyId, journey) {

  // Reserved for future updates.
  // Aurora v0.2 only creates journeys once.

}

function findJourney(sourceProgram, sourceRow) {

  const rows = getSheetData(getJourneySheet());

  for (const row of rows) {

    if (
      row[3] == sourceProgram &&
      String(row[5]) == String(sourceRow)
    ) {

      return {
        journeyId: row[0],
        data: row
      };

    }

  }

  return null;

}