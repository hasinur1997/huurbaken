/* Unsplash photos used across the site (free under the Unsplash licence).
   One place for ids keeps pages free of long URLs and makes swapping a photo a one-line change. */
export const PHOTOS = {
  heroHouse: "1568605114967-8130f3a36994",
  poolHouse: "1600596542815-ffad4c1539a9",
  family: "1570129477492-45c003edd2be",
  apartments: "1545324418-cc1a3fa10c00",
  canal: "1583295125721-766a0088cd3f",
  portfolio: "1460317442991-0ec209397118",
  livingPlants: "1502672260266-1c1ef2d93688",
  keys: "1560518883-ce09059eeffa",
  kitchen: "1484154218962-a197022b5858",
  cityWindow: "1522708323590-d24dbb6b0267",
  lounge: "1600607687939-ce8a6c25118c",
  modernNight: "1600585154340-be6161a56a0c",
  sofa: "1554995207-c18c203602cb",
} as const;

export type PhotoKey = keyof typeof PHOTOS;

export function photo(key: PhotoKey, w: number, h?: number): string {
  const size = h ? `&h=${h}&fit=crop` : "";
  return `https://images.unsplash.com/photo-${PHOTOS[key]}?auto=format&q=75&w=${w}${size}`;
}

export function srcSet(key: PhotoKey, widths: number[], ratio?: number): string {
  return widths.map((w) => `${photo(key, w, ratio ? Math.round(w / ratio) : undefined)} ${w}w`).join(", ");
}
