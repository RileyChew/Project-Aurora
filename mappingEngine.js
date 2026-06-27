/**
 * ==========================================================
 * Project Aurora
 * Revival Passport
 * Version : 0.2.0
 * Module  : Mapping Engine
 * Company : Dr Mark Leong Pte Ltd
 * ==========================================================
 *
 * Converts RM4 and RM5 rows into Aurora objects.
 */

/**
 * RM4 Header Names
 */
const RM4_FIELDS = {
  EMAIL: "Email Address",
  NAME: "Name",
  PHONE: "Phone Number",
  COUNTRY: "Country",
  AGE: "Age",
  GENDER: "Gender",
  START_WEIGHT: "Weight (kg)",
  HEIGHT: "Height (cm)"
};

/**
 * RM5 Header Names
 */
const RM5_FIELDS = {
  EMAIL: "Email Address",
  NAME: "Full Name",
  PHONE: "Phone Number",
  AGE: "Age",
  GENDER: "Gender",
  BIRTH_DATE: "Birth Date",
  START_WEIGHT: "Start Weight (kg)",
  HEIGHT: "Height (cm)"
};

/**
 * Creates a lookup map from spreadsheet headers.
 *
 * Example:
 * {
 *   "Email Address": 1,
 *   "Full Name": 2
 * }
 */
function getHeaderMap(headers) {

  const map = {};

  headers.forEach((header, index) => {

    if (!header) return;

    map[String(header).trim()] = index;

  });

  return map;

}

/**
 * Safely gets a value using the header name.
 */
function getValue(row, headerMap, headerName) {

  const index = headerMap[headerName];

  if (index === undefined) {
    return "";
  }

  return row[index];

}
/**
 * Builds a standard Aurora object.
 */
function buildAuroraObject(client, journey) {

  return {
    client: {
      email: client.email || "",
      fullName: client.fullName || "",
      phone: client.phone || "",
      gender: client.gender || "",
      birthDate: client.birthDate || "",
      country: client.country || "",
      profilePictureId: client.profilePictureId || ""
    },

    journey: {
      program: journey.program || "",
      startWeight: Number(journey.startWeight || 0),
      endWeight: Number(journey.endWeight || 0),
      height: Number(journey.height || 0),
      bmi: Number(journey.bmi || 0),
      completionDate: journey.completionDate || "",
      beforePictureId: journey.beforePictureId || "",
      afterPictureId: journey.afterPictureId || "",
      nutritionistNotes: journey.nutritionistNotes || ""
    }
  };

}
/**
 * Converts one RM5 row into a standard Aurora object.
 */
function mapRM5Row(headers, row) {

  const map = getHeaderMap(headers);

  return buildAuroraObject(

    {
      email: getValue(row, map, RM5_FIELDS.EMAIL),
      fullName: getValue(row, map, RM5_FIELDS.NAME),
      phone: getValue(row, map, RM5_FIELDS.PHONE),
      gender: getValue(row, map, RM5_FIELDS.GENDER),
      birthDate: getValue(row, map, RM5_FIELDS.BIRTH_DATE),
      country: "",
      profilePictureId: ""
    },

    {
      program: CONFIG.PROGRAMS.RM5.NAME,
      startWeight: getValue(row, map, RM5_FIELDS.START_WEIGHT),
      endWeight: "",
      height: getValue(row, map, RM5_FIELDS.HEIGHT),
      bmi: 0,
      completionDate: "",
      beforePictureId: "",
      afterPictureId: "",
      nutritionistNotes: ""
    }

  );

}
/**
 * Converts one RM4 row into a standard Aurora object.
 */
function mapRM4Row(headers, row) {

  const map = getHeaderMap(headers);

  return buildAuroraObject(

    {
      email: getValue(row, map, RM4_FIELDS.EMAIL),
      fullName: getValue(row, map, RM4_FIELDS.NAME),
      phone: getValue(row, map, RM4_FIELDS.PHONE),
      gender: getValue(row, map, RM4_FIELDS.GENDER),
      birthDate: "",
      country: getValue(row, map, RM4_FIELDS.COUNTRY),
      profilePictureId: ""
    },

    {
      program: CONFIG.PROGRAMS.RM4.NAME,
      startWeight: getValue(row, map, RM4_FIELDS.START_WEIGHT),
      endWeight: "",
      height: getValue(row, map, RM4_FIELDS.HEIGHT),
      bmi: 0,
      completionDate: "",
      beforePictureId: "",
      afterPictureId: "",
      nutritionistNotes: ""
    }

  );

}