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