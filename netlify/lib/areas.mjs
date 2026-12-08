// Singapore postal sector (first 2 digits of the postal code) -> general area, from URA's postal districts.
// Used only to describe a location publicly ("Pasir Ris area"); the full postal code is shared with staff only.
const SECTORS = [
  [["01", "02", "03", "04", "05", "06"], "Raffles Place / Marina"],
  [["07", "08"], "Tanjong Pagar"],
  [["09", "10"], "Telok Blangah / HarbourFront"],
  [["11", "12", "13"], "Pasir Panjang / Clementi"],
  [["14", "15", "16"], "Queenstown / Tiong Bahru"],
  [["17"], "Beach Road / City Hall"],
  [["18", "19"], "Bugis / Golden Mile"],
  [["20", "21"], "Little India / Farrer Park"],
  [["22", "23"], "Orchard / River Valley"],
  [["24", "25", "26", "27"], "Bukit Timah / Holland / Tanglin"],
  [["28", "29", "30"], "Novena / Thomson"],
  [["31", "32", "33"], "Balestier / Toa Payoh"],
  [["34", "35", "36", "37"], "MacPherson / Potong Pasir / Braddell"],
  [["38", "39", "40", "41"], "Geylang / Eunos / Paya Lebar"],
  [["42", "43", "44", "45"], "Katong / Joo Chiat / Marine Parade"],
  [["46", "47", "48"], "Bedok / Upper East Coast"],
  [["49", "50", "81"], "Changi / Loyang"],
  [["51", "52"], "Tampines / Pasir Ris"],
  [["53"], "Serangoon / Hougang"],
  [["54", "55"], "Hougang / Sengkang"],
  [["82"], "Punggol"],
  [["56", "57"], "Ang Mo Kio / Bishan"],
  [["58", "59"], "Upper Bukit Timah / Clementi Park"],
  [["60", "61", "62", "63", "64"], "Jurong"],
  [["65", "66", "67", "68"], "Bukit Batok / Bukit Panjang / Choa Chu Kang"],
  [["69", "70", "71"], "Tengah / Lim Chu Kang"],
  [["72", "73"], "Woodlands / Kranji"],
  [["75", "76"], "Yishun / Sembawang"],
  [["77", "78"], "Upper Thomson / Springleaf"],
  [["79", "80"], "Seletar / Yio Chu Kang"],
];
const MAP = Object.fromEntries(SECTORS.flatMap(([ks, name]) => ks.map(k => [k, name])));

export function areaFromPostal(postal) {
  const p = String(postal || "").replace(/\D/g, "");
  if (p.length !== 6) return null;
  return MAP[p.slice(0, 2)] || null;
}

// Optional: look up the street name for staff (OneMap, Singapore's official map). Never shown publicly.
export async function streetFromPostal(postal, fetchImpl = fetch) {
  const p = String(postal || "").replace(/\D/g, "");
  if (p.length !== 6) return null;
  try {
    const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 2500);
    const r = await fetchImpl(`https://www.onemap.gov.sg/api/common/elastic/search?searchVal=${p}&returnGeom=N&getAddrDetails=Y&pageNum=1`, { signal: ctl.signal });
    clearTimeout(t);
    if (!r.ok) return null;
    const j = await r.json();
    const hit = (j.results || [])[0];
    return hit ? [hit.BLK_NO, hit.ROAD_NAME].filter(Boolean).join(" ") : null;
  } catch { return null; }
}
