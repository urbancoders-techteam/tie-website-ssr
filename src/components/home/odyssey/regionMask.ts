/**
 * Dot map of South Asia for the Study in India scene: 80×80 cells of 0.5°
 * from 58°E, 39°N (row 0 = north). Land only, no borders. Bit i = row*80+col,
 * little-endian per byte. Generated from src/constants/countries.json.
 */
export const REGION = { lon0: 58, lat0: 39, step: 0.5, cols: 80, rows: 80 } as const;
export const REGION_BITS =
  "////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wAX+/////////wAA+P////////8AAPj/////////AADw/////////wMA4P////////8HAAD+//////3/DwDA7//////z/wcAgO////9/8P8DAADv////A/D/AQAAwv///wPg/wIAAOD///8BwP8AAADg//8/AID/AAAAwP//PwCA/wAAAMD//x8AgP4AAADA//8PAAD+AAAAwP//BwAA/gAAAMD//wEAAP4AAACA//8BAAD+AAAAgP8/AAAAjwAAAID/HwAAAIAAAAAA/w8AAAAAAAAAAP8PAAAAAAAAAAD+DwAAAAAAAAAA/g8AAAAAAAAAAP4fAAAAAAAAAAD8DwAAIAAAAAAA/A8AAAAAAAAAAPgPAAAgAAAAAADwDwAAAAAAAAAA8A8AAAAAAAAAAPAHAAAAAAAAAADgOwAAAAAAAAAA4DsAAAAAAAAAAOB4AAAAAAAAAADA+AAAAAAAAAAAAPgAAAAAAAAAIAD4AAAAAAAAAGAA+AAAAAAAAABgAPgAAAAAAAAAYAAwAAAAAAAAAOAAAAAAABwAAADgAAAAAAD4AAAA4AAAAAAA8AAAAOAAAAAAAOAAAADgAAAAAADAAAAA4AAAAAAAiAAAAOAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAIAAAADgAAAAAAAAAAAAQAAAAAAAAAAAAEAAAAAAAAA=";
