/* ==========================================================================
   Hyderabad Metro Smart Companion — Interactive Data & Wayfinding Script
   Pure Vanilla JavaScript | Zero frameworks | Static client-side execution
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Hyderabad Metro Network Data (Accurate Operational Corridors)
     ------------------------------------------------------------------------ */
  const LINES = {
    red: {
      id: "red",
      name: "Red Line",
      corridor: "Corridor I",
      color: "#c92a37",
      softColor: "#fae8ea",
      darkColor: "#9c1f29",
      terminals: ["Miyapur", "L.B. Nagar"],
      approxLengthKm: 29.2,
      summary:
        "North-west to south-east trunk corridor linking Miyapur residential areas through Ameerpet and central Hyderabad to L.B. Nagar.",
      stations: [
        "miyapur",
        "jntu-college",
        "kphb-colony",
        "kukatpally",
        "balanagar",
        "moosapet",
        "bharat-nagar",
        "erragadda",
        "esi-hospital",
        "sr-nagar",
        "ameerpet",
        "punjagutta",
        "irrum-manzil",
        "khairatabad",
        "lakdi-ka-pul",
        "assembly",
        "nampally",
        "gandhi-bhavan",
        "osmania-medical-college",
        "mgbs",
        "malakpet",
        "new-market",
        "musarambagh",
        "dilsukhnagar",
        "chaitanyapuri",
        "victoria-memorial",
        "lb-nagar"
      ]
    },
    blue: {
      id: "blue",
      name: "Blue Line",
      corridor: "Corridor III",
      color: "#0067a5",
      softColor: "#e6f2fa",
      darkColor: "#004c7a",
      terminals: ["Nagole", "Raidurg"],
      approxLengthKm: 27.0,
      summary:
        "East-west corridor connecting Nagole and Uppal via Secunderabad East, Parade Ground and Ameerpet to the IT corridor at HITEC City and Raidurg.",
      stations: [
        "nagole",
        "uppal",
        "stadium",
        "ngri",
        "habsiguda",
        "tarnaka",
        "mettuguda",
        "secunderabad-east",
        "parade-ground",
        "paradise",
        "rasoolpura",
        "prakash-nagar",
        "begumpet",
        "ameerpet",
        "madhura-nagar",
        "yusufguda",
        "road-no-5-jubilee-hills",
        "jubilee-hills-check-post",
        "peddamma-gudi",
        "madhapur",
        "durgam-cheruvu",
        "hitec-city",
        "raidurg"
      ]
    },
    green: {
      id: "green",
      name: "Green Line",
      corridor: "Corridor II",
      color: "#137a48",
      softColor: "#e6f4ec",
      darkColor: "#0d5834",
      terminals: ["JBS Parade Ground", "MG Bus Station (MGBS)"],
      approxLengthKm: 11.0,
      summary:
        "Central north-south connector linking JBS Parade Ground and Secunderabad West through Musheerabad and Narayanaguda to MG Bus Station (MGBS).",
      stations: [
        "parade-ground",
        "secunderabad-west",
        "gandhi-hospital",
        "musheerabad",
        "rtc-x-roads",
        "chikkadpally",
        "narayanaguda",
        "sultan-bazaar",
        "mgbs"
      ]
    }
  };

  /* All 56 unique operational stations with schematic map coordinates (1160 x 660) */
  const STATIONS = {
    // Red Line (Corridor I)
    miyapur: {
      name: "Miyapur",
      x: 110,
      y: 92,
      dx: 10,
      dy: -10,
      anchor: "start",
      major: true,
      note: "North-western terminal station of the Red Line serving Miyapur and surrounding commuter routes."
    },
    "jntu-college": {
      name: "JNTU College",
      x: 146,
      y: 112,
      dx: 8,
      dy: -10,
      anchor: "start",
      note: "Convenient station near Jawaharlal Nehru Technological University Hyderabad."
    },
    "kphb-colony": {
      name: "KPHB Colony",
      x: 182,
      y: 132,
      dx: -8,
      dy: 17,
      anchor: "end",
      note: "Busy residential and commercial stop serving Kukatpally Housing Board Colony."
    },
    kukatpally: {
      name: "Kukatpally",
      x: 218,
      y: 152,
      dx: 8,
      dy: -10,
      anchor: "start",
      note: "Major station along the western retail and residential belt on the Red Line."
    },
    balanagar: {
      name: "Balanagar",
      officialName: "Dr. B.R. Ambedkar Balanagar",
      x: 254,
      y: 172,
      dx: -8,
      dy: 17,
      anchor: "end",
      note: "Also known as Dr. B.R. Ambedkar Balanagar station."
    },
    moosapet: {
      name: "Moosapet",
      x: 290,
      y: 192,
      dx: 8,
      dy: -10,
      anchor: "start",
      note: "Intermediate station linking Moosapet with central Hyderabad."
    },
    "bharat-nagar": {
      name: "Bharat Nagar",
      x: 326,
      y: 212,
      dx: -8,
      dy: 17,
      anchor: "end",
      note: "Intermediate station between Moosapet and Erragadda."
    },
    erragadda: {
      name: "Erragadda",
      x: 362,
      y: 232,
      dx: 8,
      dy: -10,
      anchor: "start",
      note: "Station serving the Erragadda neighborhood on Corridor I."
    },
    "esi-hospital": {
      name: "ESI Hospital",
      x: 398,
      y: 252,
      dx: -8,
      dy: 17,
      anchor: "end",
      note: "Stop located adjacent to the ESI Hospital precinct."
    },
    "sr-nagar": {
      name: "S.R. Nagar",
      x: 434,
      y: 272,
      dx: -10,
      dy: 17,
      anchor: "end",
      note: "Serves Sanjeeva Reddy Nagar, one stop west of Ameerpet interchange."
    },
    ameerpet: {
      name: "Ameerpet",
      x: 470,
      y: 292,
      dx: -14,
      dy: -12,
      anchor: "end",
      major: true,
      interchange: true,
      note: "Primary interchange hub connecting the Red Line (Corridor I) and Blue Line (Corridor III) inside the paid concourse."
    },
    punjagutta: {
      name: "Punjagutta",
      x: 488,
      y: 320,
      dx: 12,
      dy: 3,
      anchor: "start",
      note: "Central retail and transit stop just south-east of Ameerpet."
    },
    "irrum-manzil": {
      name: "Irrum Manzil",
      x: 506,
      y: 348,
      dx: -12,
      dy: 3,
      anchor: "end",
      note: "Serves the Irrum Manzil area between Punjagutta and Khairatabad."
    },
    khairatabad: {
      name: "Khairatabad",
      x: 524,
      y: 376,
      dx: 12,
      dy: 3,
      anchor: "start",
      note: "Central station offering proximity toward Hussain Sagar and Khairatabad Junction."
    },
    "lakdi-ka-pul": {
      name: "Lakdi-ka-pul",
      x: 542,
      y: 404,
      dx: -12,
      dy: 4,
      anchor: "end",
      note: "Key central stop serving offices and bus connections along the Red Line."
    },
    assembly: {
      name: "Assembly",
      x: 560,
      y: 432,
      dx: -10,
      dy: 17,
      anchor: "end",
      note: "Located near the Telangana State Legislative Assembly precinct and Public Gardens."
    },
    nampally: {
      name: "Nampally",
      x: 594,
      y: 452,
      dx: 0,
      dy: 18,
      anchor: "middle",
      note: "Convenient station for Hyderabad Deccan (Nampally) railway station."
    },
    "gandhi-bhavan": {
      name: "Gandhi Bhavan",
      x: 632,
      y: 452,
      dx: 0,
      dy: -12,
      anchor: "middle",
      note: "Central Red Line station between Nampally and Osmania Medical College."
    },
    "osmania-medical-college": {
      name: "Osmania Medical College",
      shortLabel: "Osmania Med. Col.",
      x: 670,
      y: 452,
      dx: 0,
      dy: 18,
      anchor: "middle",
      note: "Serves Osmania Medical College and Koti area, one stop from MGBS."
    },
    mgbs: {
      name: "MG Bus Station (MGBS)",
      shortLabel: "MGBS",
      x: 710,
      y: 452,
      dx: 14,
      dy: 5,
      anchor: "start",
      major: true,
      interchange: true,
      note: "Major interchange connecting Red Line (Corridor I) and Green Line (Corridor II), integrated near the Mahatma Gandhi Bus Station."
    },
    malakpet: {
      name: "Malakpet",
      x: 748,
      y: 478,
      dx: -11,
      dy: 12,
      anchor: "end",
      note: "Red Line stop south-east of MGBS serving Malakpet."
    },
    "new-market": {
      name: "New Market",
      x: 786,
      y: 504,
      dx: 11,
      dy: -4,
      anchor: "start",
      note: "Residential and local market station between Malakpet and Musarambagh."
    },
    musarambagh: {
      name: "Musarambagh",
      x: 824,
      y: 530,
      dx: -11,
      dy: 12,
      anchor: "end",
      note: "Intermediate station approaching Dilsukhnagar on the Red Line."
    },
    dilsukhnagar: {
      name: "Dilsukhnagar",
      x: 862,
      y: 556,
      dx: 11,
      dy: -4,
      anchor: "start",
      major: true,
      note: "High-ridership educational and commercial hub in south-east Hyderabad."
    },
    chaitanyapuri: {
      name: "Chaitanyapuri",
      x: 900,
      y: 582,
      dx: -11,
      dy: 12,
      anchor: "end",
      note: "Intermediate station between Dilsukhnagar and Victoria Memorial."
    },
    "victoria-memorial": {
      name: "Victoria Memorial",
      x: 938,
      y: 608,
      dx: 11,
      dy: -4,
      anchor: "start",
      note: "Penultimate station heading toward the L.B. Nagar terminal."
    },
    "lb-nagar": {
      name: "L.B. Nagar",
      x: 976,
      y: 632,
      dx: 11,
      dy: 4,
      anchor: "start",
      major: true,
      note: "South-eastern terminal station of the Red Line serving L.B. Nagar and eastern ring road links."
    },

    // Blue Line (Corridor III)
    nagole: {
      name: "Nagole",
      x: 1054,
      y: 258,
      dx: -8,
      dy: 18,
      anchor: "middle",
      major: true,
      note: "Eastern terminal station of the Blue Line serving Nagole."
    },
    uppal: {
      name: "Uppal",
      x: 1018,
      y: 236,
      dx: 6,
      dy: -11,
      anchor: "start",
      note: "Major station in eastern Hyderabad linking residential and bus corridors."
    },
    stadium: {
      name: "Stadium",
      x: 982,
      y: 214,
      dx: 6,
      dy: -11,
      anchor: "start",
      note: "Station serving the Rajiv Gandhi International Cricket Stadium area."
    },
    ngri: {
      name: "NGRI",
      x: 942,
      y: 196,
      dx: 0,
      dy: 18,
      anchor: "middle",
      note: "Located near the National Geophysical Research Institute campus."
    },
    habsiguda: {
      name: "Habsiguda",
      x: 896,
      y: 196,
      dx: 0,
      dy: -12,
      anchor: "middle",
      note: "Serves the Habsiguda neighborhood along Corridor III."
    },
    tarnaka: {
      name: "Tarnaka",
      x: 850,
      y: 196,
      dx: 0,
      dy: 18,
      anchor: "middle",
      note: "Connects Tarnaka and nearby educational institutions to the Blue Line."
    },
    mettuguda: {
      name: "Mettuguda",
      x: 804,
      y: 196,
      dx: 0,
      dy: -12,
      anchor: "middle",
      note: "Intermediate station east of Secunderabad East."
    },
    "secunderabad-east": {
      name: "Secunderabad East",
      shortLabel: "Sec'bad East",
      x: 758,
      y: 196,
      dx: 0,
      dy: 18,
      anchor: "middle",
      major: true,
      note: "Key access station for Secunderabad Junction railway station."
    },
    "parade-ground": {
      name: "Parade Ground / JBS",
      blueName: "Parade Ground",
      greenName: "JBS Parade Ground",
      shortLabel: "Parade Ground",
      x: 710,
      y: 196,
      dx: 0,
      dy: -15,
      anchor: "middle",
      major: true,
      interchange: true,
      note: "Interchange hub connecting the Blue Line (Parade Ground) and Green Line (JBS Parade Ground), near Jubilee Bus Station."
    },
    paradise: {
      name: "Paradise",
      x: 656,
      y: 196,
      dx: 0,
      dy: 18,
      anchor: "middle",
      note: "Well-known central Secunderabad stop one station west of Parade Ground."
    },
    rasoolpura: {
      name: "Rasoolpura",
      x: 604,
      y: 196,
      dx: 0,
      dy: -12,
      anchor: "middle",
      note: "Intermediate station serving Rasoolpura on the Blue Line."
    },
    "prakash-nagar": {
      name: "Prakash Nagar",
      x: 552,
      y: 196,
      dx: 0,
      dy: 18,
      anchor: "middle",
      note: "Serves Prakash Nagar between Rasoolpura and Begumpet."
    },
    begumpet: {
      name: "Begumpet",
      x: 510,
      y: 244,
      dx: 12,
      dy: 4,
      anchor: "start",
      major: true,
      note: "Commercial stop offering access near Begumpet railway station."
    },
    "madhura-nagar": {
      name: "Madhura Nagar",
      officialName: "Taruni Madhura Nagar",
      x: 428,
      y: 332,
      dx: -12,
      dy: -6,
      anchor: "end",
      note: "Also known as Taruni Madhura Nagar, just west of Ameerpet on the Blue Line."
    },
    yusufguda: {
      name: "Yusufguda",
      x: 386,
      y: 372,
      dx: -12,
      dy: -6,
      anchor: "end",
      note: "Intermediate station serving Yusufguda on Corridor III."
    },
    "road-no-5-jubilee-hills": {
      name: "Road No. 5 Jubilee Hills",
      shortLabel: "Rd. 5 Jubilee Hills",
      x: 344,
      y: 410,
      dx: 0,
      dy: 18,
      anchor: "middle",
      note: "Serves the eastern entry to Jubilee Hills on the Blue Line."
    },
    "jubilee-hills-check-post": {
      name: "Jubilee Hills Check Post",
      shortLabel: "Jubilee Hills CP",
      x: 298,
      y: 432,
      dx: 0,
      dy: -12,
      anchor: "middle",
      note: "Important stop near Jubilee Hills Check Post junction."
    },
    "peddamma-gudi": {
      name: "Peddamma Gudi",
      x: 252,
      y: 432,
      dx: 0,
      dy: 18,
      anchor: "middle",
      note: "Station serving Peddamma Temple precinct and nearby Jubilee Hills streets."
    },
    madhapur: {
      name: "Madhapur",
      x: 206,
      y: 432,
      dx: 0,
      dy: -12,
      anchor: "middle",
      note: "Key stop serving Madhapur commercial offices and residential zones."
    },
    "durgam-cheruvu": {
      name: "Durgam Cheruvu",
      x: 160,
      y: 432,
      dx: 0,
      dy: 18,
      anchor: "middle",
      note: "Access point near Durgam Cheruvu lake and cable-stayed bridge zone."
    },
    "hitec-city": {
      name: "HITEC City",
      x: 112,
      y: 432,
      dx: 0,
      dy: -12,
      anchor: "middle",
      major: true,
      note: "Major technology district station serving Cyber Towers and HITEC City campuses."
    },
    raidurg: {
      name: "Raidurg",
      x: 62,
      y: 432,
      dx: 0,
      dy: 18,
      anchor: "middle",
      major: true,
      note: "Western terminal station of the Blue Line serving Raidurg and Mindspace IT corridor."
    },

    // Green Line (Corridor II)
    "secunderabad-west": {
      name: "Secunderabad West",
      x: 710,
      y: 228,
      dx: 12,
      dy: 4,
      anchor: "start",
      note: "Green Line station serving western Secunderabad and nearby bus stops."
    },
    "gandhi-hospital": {
      name: "Gandhi Hospital",
      x: 710,
      y: 260,
      dx: 12,
      dy: 4,
      anchor: "start",
      note: "Direct access station serving Gandhi Hospital and medical campus."
    },
    musheerabad: {
      name: "Musheerabad",
      x: 710,
      y: 292,
      dx: 12,
      dy: 4,
      anchor: "start",
      note: "Intermediate station on the Green Line in central Hyderabad."
    },
    "rtc-x-roads": {
      name: "R.T.C. X Roads",
      x: 710,
      y: 324,
      dx: 12,
      dy: 4,
      anchor: "start",
      note: "Busy junction station serving R.T.C. Crossroads."
    },
    chikkadpally: {
      name: "Chikkadpally",
      x: 710,
      y: 356,
      dx: 12,
      dy: 4,
      anchor: "start",
      note: "Serves the Chikkadpally residential and commercial locality."
    },
    narayanaguda: {
      name: "Narayanaguda",
      x: 710,
      y: 388,
      dx: 12,
      dy: 4,
      anchor: "start",
      note: "Central Green Line station serving Narayanaguda."
    },
    "sultan-bazaar": {
      name: "Sultan Bazaar",
      x: 710,
      y: 420,
      dx: 12,
      dy: 4,
      anchor: "start",
      note: "Historic market locality stop one station north of MGBS."
    }
  };

  /* Helper: which corridors serve a station */
  function getStationLines(stationId) {
    return Object.keys(LINES).filter((key) =>
      LINES[key].stations.includes(stationId)
    );
  }

  /* Helper: contextual display name when riding a specific line */
  function getDisplayName(stationId, lineId) {
    const st = STATIONS[stationId];
    if (!st) return stationId;
    if (stationId === "parade-ground") {
      if (lineId === "blue") return st.blueName;
      if (lineId === "green") return st.greenName;
    }
    return st.name;
  }

  /* Helper: direction label along a line */
  function getDirectionLabel(lineId, fromId, toId) {
    const list = LINES[lineId].stations;
    const i = list.indexOf(fromId);
    const j = list.indexOf(toId);
    if (j > i) return "toward " + getDisplayName(list[list.length - 1], lineId);
    return "toward " + getDisplayName(list[0], lineId);
  }

  /* Helper: create SVG element cleanly */
  const SVG_NS = "http://www.w3.org/2000/svg";
  function svgEl(tag, attrs) {
    const el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach((k) => el.setAttribute(k, String(attrs[k])));
    }
    return el;
  }

  /* ------------------------------------------------------------------------
     2. Shortest-Path Routing Algorithm (Dijkstra with Transfer Penalty)
     ------------------------------------------------------------------------ */
  function findShortestRoute(originId, destId) {
    if (!STATIONS[originId] || !STATIONS[destId] || originId === destId) {
      return null;
    }

    const TRANSFER_PENALTY = 1.6;
    const dist = new Map();
    const prev = new Map();
    const unvisited = new Set();

    Object.keys(LINES).forEach((lineId) => {
      LINES[lineId].stations.forEach((stId) => {
        const key = `${stId}|${lineId}`;
        dist.set(key, Infinity);
        unvisited.add(key);
      });
    });

    getStationLines(originId).forEach((lineId) => {
      dist.set(`${originId}|${lineId}`, 0);
    });

    while (unvisited.size > 0) {
      let current = null;
      let best = Infinity;
      unvisited.forEach((key) => {
        const d = dist.get(key);
        if (d < best) {
          best = d;
          current = key;
        }
      });

      if (!current || best === Infinity) break;
      const [curStation, curLine] = current.split("|");
      if (curStation === destId) {
        return buildJourneySummary(prev, current);
      }

      unvisited.delete(current);

      // Adjacent stops on same line
      const list = LINES[curLine].stations;
      const idx = list.indexOf(curStation);
      [-1, 1].forEach((step) => {
        const nextIdx = idx + step;
        if (nextIdx >= 0 && nextIdx < list.length) {
          const nextKey = `${list[nextIdx]}|${curLine}`;
          if (unvisited.has(nextKey)) {
            const alt = best + 1;
            if (alt < dist.get(nextKey)) {
              dist.set(nextKey, alt);
              prev.set(nextKey, current);
            }
          }
        }
      });

      // Line interchange at same station
      getStationLines(curStation).forEach((otherLine) => {
        if (otherLine === curLine) return;
        const transferKey = `${curStation}|${otherLine}`;
        if (unvisited.has(transferKey)) {
          const alt = best + TRANSFER_PENALTY;
          if (alt < dist.get(transferKey)) {
            dist.set(transferKey, alt);
            prev.set(transferKey, current);
          }
        }
      });
    }

    return null;
  }

  function buildJourneySummary(prev, endKey) {
    const raw = [];
    let cur = endKey;
    while (cur) {
      const [stationId, lineId] = cur.split("|");
      raw.unshift({ stationId, lineId });
      cur = prev.get(cur);
    }

    // Group consecutive states into legs
    const legs = [];
    const interchanges = [];
    let currentLeg = null;

    for (let i = 0; i < raw.length; i++) {
      const step = raw[i];
      if (!currentLeg) {
        currentLeg = {
          lineId: step.lineId,
          stations: [step.stationId]
        };
      } else if (step.lineId === currentLeg.lineId) {
        if (currentLeg.stations[currentLeg.stations.length - 1] !== step.stationId) {
          currentLeg.stations.push(step.stationId);
        }
      } else {
        // Transfer occurred at same stationId
        if (currentLeg.stations.length > 1) {
          legs.push(currentLeg);
          interchanges.push({
            stationId: step.stationId,
            fromLine: currentLeg.lineId,
            toLine: step.lineId
          });
        }
        currentLeg = {
          lineId: step.lineId,
          stations: [step.stationId]
        };
      }
    }
    if (currentLeg && currentLeg.stations.length > 1) {
      legs.push(currentLeg);
    }

    legs.forEach((leg) => {
      leg.stops = leg.stations.length - 1;
      leg.from = leg.stations[0];
      leg.to = leg.stations[leg.stations.length - 1];
      leg.direction = getDirectionLabel(leg.lineId, leg.from, leg.to);
    });

    const totalStops = legs.reduce((sum, l) => sum + l.stops, 0);
    const originId = legs[0].from;
    const destId = legs[legs.length - 1].to;

    /* Sample Estimates (explicitly labeled as sample estimates in UI) */
    const approxKm = Math.round(totalStops * 1.12 * 10) / 10;
    const estMinutes = Math.max(
      4,
      Math.round(totalStops * 2.1 + interchanges.length * 4 + 2)
    );
    const estFare = calculateSampleFare(totalStops);
    const estSmartCardFare = Math.max(10, Math.round(estFare * 0.9));

    return {
      originId,
      destId,
      legs,
      interchanges,
      totalStops,
      approxKm,
      estMinutes,
      estFare,
      estSmartCardFare
    };
  }

  /* Distance/stop slab sample estimate modeled approximately on typical urban metro slabs */
  function calculateSampleFare(stops) {
    if (stops <= 2) return 10;
    if (stops <= 4) return 15;
    if (stops <= 6) return 25;
    if (stops <= 9) return 35;
    if (stops <= 12) return 40;
    if (stops <= 15) return 45;
    if (stops <= 18) return 50;
    if (stops <= 22) return 55;
    return 60;
  }

  /* ------------------------------------------------------------------------
     3. Reusable Schematic SVG Map Renderer (lines.html & estimator.html)
     ------------------------------------------------------------------------ */
  function renderMetroMap(containerEl, options) {
    const opts = Object.assign(
      {
        activeLine: "all",
        selectedStationId: null,
        route: null,
        onStationSelect: null,
        tooltipEl: null
      },
      options
    );

    const svg = svgEl("svg", {
      viewBox: "0 0 1160 670",
      class: "metro-map-svg",
      role: "img",
      "aria-label":
        "Interactive schematic map of the Hyderabad Metro Red, Blue, and Green Lines"
    });

    // Subtle transit grid backdrop & Hussain Sagar visual anchor
    const bgGroup = svgEl("g", { "aria-hidden": "true" });
    bgGroup.appendChild(
      svgEl("rect", {
        x: 0,
        y: 0,
        width: 1160,
        height: 670,
        fill: "#ffffff"
      })
    );
    // Faint schematic grid
    for (let x = 80; x < 1160; x += 100) {
      bgGroup.appendChild(
        svgEl("line", {
          x1: x,
          y1: 0,
          x2: x,
          y2: 670,
          stroke: "#f0f2ee",
          "stroke-width": 1
        })
      );
    }
    for (let y = 80; y < 670; y += 100) {
      bgGroup.appendChild(
        svgEl("line", {
          x1: 0,
          y1: y,
          x2: 1160,
          y2: y,
          stroke: "#f0f2ee",
          "stroke-width": 1
        })
      );
    }
    // Stylized Hussain Sagar water reference for Hyderabad geographical grounding
    const lake = svgEl("path", {
      d: "M588,285 Q628,274 646,308 Q662,340 628,365 Q592,374 576,342 Q564,306 588,285 Z",
      fill: "#e9f3f8",
      stroke: "#c7dfec",
      "stroke-width": 1.2
    });
    bgGroup.appendChild(lake);
    const lakeText = svgEl("text", {
      x: 612,
      y: 332,
      "text-anchor": "middle",
      fill: "#5b89a2",
      "font-size": 9,
      "font-weight": 700,
      "font-family": "sans-serif"
    });
    lakeText.textContent = "Hussain Sagar";
    bgGroup.appendChild(lakeText);

    // Subtle corridor terminal tags on background
    const redLabel = svgEl("text", {
      x: 92,
      y: 62,
      fill: LINES.red.color,
      "font-size": 10.5,
      "font-weight": 800,
      "font-family": "sans-serif"
    });
    redLabel.textContent = "RED LINE · CORRIDOR I";
    bgGroup.appendChild(redLabel);

    const blueLabel = svgEl("text", {
      x: 1086,
      y: 294,
      "text-anchor": "end",
      fill: LINES.blue.color,
      "font-size": 10.5,
      "font-weight": 800,
      "font-family": "sans-serif"
    });
    blueLabel.textContent = "BLUE LINE · CORRIDOR III";
    bgGroup.appendChild(blueLabel);

    const greenLabel = svgEl("text", {
      x: 742,
      y: 132,
      fill: LINES.green.color,
      "font-size": 10.5,
      "font-weight": 800,
      "font-family": "sans-serif"
    });
    greenLabel.textContent = "GREEN LINE · CORRIDOR II";
    bgGroup.appendChild(greenLabel);

    // Subtle arrow guide pointing from Green header down to Parade Ground
    bgGroup.appendChild(
      svgEl("line", {
        x1: 742,
        y1: 140,
        x2: 718,
        y2: 184,
        stroke: LINES.green.color,
        "stroke-width": 1.2,
        "stroke-dasharray": "3 3",
        opacity: 0.65
      })
    );
    svg.appendChild(bgGroup);

    const routeStationSet = new Set();
    const interchangeStationSet = new Set();
    if (opts.route) {
      opts.route.legs.forEach((leg) =>
        leg.stations.forEach((id) => routeStationSet.add(id))
      );
      opts.route.interchanges.forEach((ic) =>
        interchangeStationSet.add(ic.stationId)
      );
    }

    // Layer 1: Base corridor lines
    const baseLinesGroup = svgEl("g");
    Object.keys(LINES).forEach((lineId) => {
      const line = LINES[lineId];
      const pts = line.stations
        .map((id) => `${STATIONS[id].x},${STATIONS[id].y}`)
        .join(" ");
      const isDimmed =
        (opts.route && true) ||
        (!opts.route && opts.activeLine !== "all" && opts.activeLine !== lineId);

      const poly = svgEl("polyline", {
        points: pts,
        stroke: line.color,
        class: "map-corridor-base" + (isDimmed ? " is-dimmed" : "")
      });
      baseLinesGroup.appendChild(poly);
    });
    svg.appendChild(baseLinesGroup);

    // Layer 2: Highlighted Route Legs (Animated Draw + Flowing Directional Dashes)
    if (opts.route) {
      const routeGroup = svgEl("g", { class: "map-route-layer" });
      let totalDelay = 0;

      opts.route.legs.forEach((leg) => {
        const line = LINES[leg.lineId];
        const pts = leg.stations
          .map((id) => `${STATIONS[id].x},${STATIONS[id].y}`)
          .join(" ");

        // White backing halo so active route separates crisply from background grid
        const casing = svgEl("polyline", {
          points: pts,
          fill: "none",
          stroke: "#101920",
          "stroke-width": 14,
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          opacity: 0.16
        });
        routeGroup.appendChild(casing);

        const activePath = svgEl("polyline", {
          points: pts,
          stroke: line.color,
          class: "map-corridor-highlight animate-draw"
        });
        routeGroup.appendChild(activePath);

        // Compute exact polyline length for stroke-dashoffset draw transition
        let length = 0;
        for (let i = 1; i < leg.stations.length; i++) {
          const a = STATIONS[leg.stations[i - 1]];
          const b = STATIONS[leg.stations[i]];
          length += Math.hypot(b.x - a.x, b.y - a.y);
        }
        const safeLen = Math.max(10, Math.ceil(length + 8));
        activePath.style.strokeDasharray = `${safeLen}`;
        activePath.style.strokeDashoffset = `${safeLen}`;
        activePath.style.animationDelay = `${totalDelay}ms`;
        totalDelay += 260;

        // Animated flowing white directional pulse along path
        const pulse = svgEl("polyline", {
          points: pts,
          class: "map-route-pulse"
        });
        routeGroup.appendChild(pulse);
      });

      svg.appendChild(routeGroup);
    }

    // Layer 3: Station markers & interactive hit targets
    const stationsGroup = svgEl("g");
    const labelsGroup = svgEl("g");

    Object.keys(STATIONS).forEach((stationId) => {
      const st = STATIONS[stationId];
      const lines = getStationLines(stationId);
      const isInterchange = Boolean(st.interchange);
      const isOrigin = opts.route && opts.route.originId === stationId;
      const isDest = opts.route && opts.route.destId === stationId;
      const isRouteTransfer = interchangeStationSet.has(stationId);
      const isOnRoute = opts.route && routeStationSet.has(stationId);
      const isSelected = opts.selectedStationId === stationId;

      const dimmedByLine =
        !opts.route &&
        opts.activeLine !== "all" &&
        !lines.includes(opts.activeLine);
      const dimmedByRoute = Boolean(opts.route) && !isOnRoute;
      const isDimmed = dimmedByLine || dimmedByRoute;

      const group = svgEl("g", {
        class:
          "map-station-group " + (isDimmed ? "is-dimmed" : "is-active"),
        tabindex: "0",
        role: "button",
        "aria-label": `${st.name}${
          isInterchange ? " interchange station" : " station"
        } on ${lines.map((l) => LINES[l].name).join(" and ")}`
      });

      // Hit area for effortless tap/hover on mobile & desktop
      group.appendChild(
        svgEl("circle", {
          cx: st.x,
          cy: st.y,
          r: 14,
          class: "map-station-hit"
        })
      );

      // Animated halo for Origin / Destination / Active Interchange Transfer
      if (isOrigin) {
        group.appendChild(
          svgEl("circle", {
            cx: st.x,
            cy: st.y,
            r: 13,
            fill: "none",
            stroke: "#f0a429",
            "stroke-width": 3,
            class: "map-station-halo"
          })
        );
      } else if (isDest) {
        group.appendChild(
          svgEl("circle", {
            cx: st.x,
            cy: st.y,
            r: 13,
            fill: "none",
            stroke: "#c92a37",
            "stroke-width": 3,
            class: "map-station-halo"
          })
        );
      } else if (isRouteTransfer) {
        group.appendChild(
          svgEl("circle", {
            cx: st.x,
            cy: st.y,
            r: 14,
            fill: "none",
            stroke: "#101920",
            "stroke-width": 2.6,
            class: "map-station-halo"
          })
        );
      } else if (isSelected) {
        group.appendChild(
          svgEl("circle", {
            cx: st.x,
            cy: st.y,
            r: 12,
            fill: "none",
            stroke: "#101920",
            "stroke-width": 2.2
          })
        );
      }

      // Main marker geometry
      if (isOrigin) {
        group.appendChild(
          svgEl("circle", {
            cx: st.x,
            cy: st.y,
            r: 9,
            fill: "#f0a429",
            stroke: "#101920",
            "stroke-width": 3.2
          })
        );
      } else if (isDest) {
        group.appendChild(
          svgEl("circle", {
            cx: st.x,
            cy: st.y,
            r: 9.5,
            fill: "#ffffff",
            stroke: "#c92a37",
            "stroke-width": 3.4
          })
        );
        group.appendChild(
          svgEl("circle", {
            cx: st.x,
            cy: st.y,
            r: 4,
            fill: "#c92a37"
          })
        );
      } else if (isInterchange) {
        group.appendChild(
          svgEl("circle", {
            cx: st.x,
            cy: st.y,
            r: 8.5,
            class: "map-station-interchange-outer"
          })
        );
        group.appendChild(
          svgEl("circle", {
            cx: st.x,
            cy: st.y,
            r: 3.4,
            fill: isRouteTransfer ? "#f0a429" : "#101920"
          })
        );
      } else {
        const dotColor = LINES[lines[0]].color;
        group.appendChild(
          svgEl("circle", {
            cx: st.x,
            cy: st.y,
            r: isOnRoute ? 5.6 : st.major ? 6 : 4.6,
            stroke: isOnRoute ? "#101920" : dotColor,
            class: "map-station-dot"
          })
        );
      }

      // Label text
      const labelText = svgEl("text", {
        x: st.x + (st.dx || 0),
        y: st.y + (st.dy || 0),
        "text-anchor": st.anchor || "start",
        class:
          "map-station-label" +
          (st.major || isOrigin || isDest || isRouteTransfer
            ? " map-station-label--major"
            : "") +
          (isDimmed ? " is-dimmed" : "")
      });
      labelText.textContent = st.shortLabel || st.name;
      labelsGroup.appendChild(labelText);

      // Signal Callout Tags on Active Route (START / END / CHANGE)
      if (isOrigin || isDest || isRouteTransfer) {
        const tagLabel = isOrigin ? "START" : isDest ? "END" : "CHANGE";
        const tagBg = isOrigin
          ? "#101920"
          : isDest
            ? "#c92a37"
            : "#f0a429";
        const tagInk = isRouteTransfer ? "#101920" : "#ffffff";
        const width = tagLabel.length * 7 + 12;
        const tagY = st.y - 31;
        const tagGroup = svgEl("g", { "pointer-events": "none" });
        tagGroup.appendChild(
          svgEl("rect", {
            x: st.x - width / 2,
            y: tagY,
            width,
            height: 16,
            rx: 3,
            fill: tagBg
          })
        );
        const t = svgEl("text", {
          x: st.x,
          y: tagY + 11.2,
          "text-anchor": "middle",
          fill: tagInk,
          "font-size": 8.6,
          "font-weight": 800,
          "font-family": "sans-serif",
          "letter-spacing": "0.04em"
        });
        t.textContent = tagLabel;
        tagGroup.appendChild(t);
        labelsGroup.appendChild(tagGroup);
      }

      // Hover & tap tooltip handlers
      function showTip() {
        if (!opts.tooltipEl) return;
        const lineNames = lines.map((l) => LINES[l].name).join(" + ");
        const extra = isOrigin
          ? " · Origin"
          : isDest
            ? " · Destination"
            : isRouteTransfer
              ? " · Interchange transfer"
              : isInterchange
                ? " · Interchange"
                : "";
        opts.tooltipEl.innerHTML = "";
        const strong = document.createElement("strong");
        strong.textContent = st.name;
        const span = document.createElement("span");
        span.textContent = `${lineNames}${extra}`;
        opts.tooltipEl.appendChild(strong);
        opts.tooltipEl.appendChild(span);

        const stageRect = containerEl.getBoundingClientRect();
        const svgRect = svg.getBoundingClientRect();
        const px =
          svgRect.left - stageRect.left + (st.x / 1160) * svgRect.width;
        const py = svgRect.top - stageRect.top + (st.y / 670) * svgRect.height;

        const clampedX = Math.max(92, Math.min(stageRect.width - 92, px));
        opts.tooltipEl.style.left = `${clampedX}px`;
        opts.tooltipEl.style.top = `${py}px`;
        opts.tooltipEl.classList.add("is-visible");
      }

      function hideTip() {
        if (!opts.tooltipEl) return;
        opts.tooltipEl.classList.remove("is-visible");
      }

      group.addEventListener("mouseenter", showTip);
      group.addEventListener("focus", showTip);
      group.addEventListener("mouseleave", hideTip);
      group.addEventListener("blur", hideTip);

      group.addEventListener("click", () => {
        showTip();
        if (typeof opts.onStationSelect === "function") {
          opts.onStationSelect(stationId);
        }
      });

      group.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          showTip();
          if (typeof opts.onStationSelect === "function") {
            opts.onStationSelect(stationId);
          }
        }
      });

      stationsGroup.appendChild(group);
    });

    svg.appendChild(stationsGroup);
    svg.appendChild(labelsGroup);

    // Replace SVG content cleanly
    const existingSvg = containerEl.querySelector("svg.metro-map-svg");
    if (existingSvg) {
      containerEl.replaceChild(svg, existingSvg);
    } else {
      containerEl.prepend(svg);
    }
  }

  /* ------------------------------------------------------------------------
     4. Mobile Navigation Toggle (Shared Across All 4 Pages)
     ------------------------------------------------------------------------ */
  function initMobileMenu() {
    const btn = document.getElementById("menu-toggle");
    const panel = document.getElementById("mobile-nav");
    if (!btn || !panel) return;

    btn.addEventListener("click", () => {
      const open = panel.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(open));
    });

    // Close menu when pressing Escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && panel.classList.contains("is-open")) {
        panel.classList.remove("is-open");
        btn.setAttribute("aria-expanded", "false");
        btn.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Homepage Mini Interactive Preview (index.html)
     ------------------------------------------------------------------------ */
  function initHomePreview() {
    const miniSvg = document.getElementById("hero-mini-svg");
    if (!miniSvg) return;
    const buttons = document.querySelectorAll("[data-preview-line]");
    const linePaths = miniSvg.querySelectorAll("[data-mini-corridor]");
    const statusText = document.getElementById("hero-map-caption");

    const captions = {
      all: "All 3 corridors meeting at Ameerpet, MGBS, and Parade Ground",
      red: "Red Line · Miyapur ↔ L.B. Nagar (27 stations)",
      blue: "Blue Line · Nagole ↔ Raidurg (23 stations)",
      green: "Green Line · JBS Parade Ground ↔ MGBS (9 stations)"
    };

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-preview-line");
        buttons.forEach((b) =>
          b.setAttribute("aria-pressed", String(b === btn))
        );
        linePaths.forEach((path) => {
          const lineId = path.getAttribute("data-mini-corridor");
          path.style.opacity =
            target === "all" || target === lineId ? "1" : "0.2";
        });
        if (statusText) {
          statusText.textContent = captions[target] || captions.all;
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Metro Lines & Interactive Map Page (lines.html)
     ------------------------------------------------------------------------ */
  function initLinesPage() {
    const mapStage = document.getElementById("lines-map-stage");
    const listContainer = document.getElementById("corridor-lists");
    if (!mapStage || !listContainer) return;

    const tooltipEl = document.getElementById("lines-map-tooltip");
    const filterButtons = document.querySelectorAll("[data-line-filter]");
    const inspectorName = document.getElementById("inspector-name");
    const inspectorCorridors = document.getElementById("inspector-corridors");
    const inspectorDesc = document.getElementById("inspector-desc");
    const inspectorRole = document.getElementById("inspector-role");
    const inspectorNeighbors = document.getElementById("inspector-neighbors");
    const inspectorFromLink = document.getElementById("inspector-from-link");
    const inspectorToLink = document.getElementById("inspector-to-link");

    const params = new URLSearchParams(window.location.search);
    const paramLine = params.get("line");
    const paramStation = params.get("station");

    const state = {
      activeLine: ["red", "blue", "green"].includes(paramLine)
        ? paramLine
        : "all",
      selectedStationId:
        paramStation && STATIONS[paramStation] ? paramStation : "ameerpet"
    };

    function getNeighborsText(stationId) {
      const names = [];
      getStationLines(stationId).forEach((lId) => {
        const arr = LINES[lId].stations;
        const i = arr.indexOf(stationId);
        if (i > 0) names.push(STATIONS[arr[i - 1]].name);
        if (i < arr.length - 1) names.push(STATIONS[arr[i + 1]].name);
      });
      return Array.from(new Set(names)).join(", ");
    }

    function updateInspector(stationId) {
      const st = STATIONS[stationId];
      if (!st) return;
      const lines = getStationLines(stationId);
      inspectorName.textContent = st.name;

      inspectorCorridors.innerHTML = "";
      lines.forEach((lId) => {
        const tag = document.createElement("span");
        tag.className = "corridor-text-tag";
        const sw = document.createElement("span");
        sw.className = `line-swatch line-swatch--${lId}`;
        sw.style.background = LINES[lId].color;
        tag.appendChild(sw);
        tag.appendChild(
          document.createTextNode(`${LINES[lId].name} (${LINES[lId].corridor})`)
        );
        inspectorCorridors.appendChild(tag);
      });

      inspectorDesc.textContent = st.note;

      let roleLabel = "Intermediate station";
      if (st.interchange) roleLabel = "Interchange hub";
      else {
        const isTerminal = lines.some((lId) => {
          const arr = LINES[lId].stations;
          return arr[0] === stationId || arr[arr.length - 1] === stationId;
        });
        if (isTerminal) roleLabel = "Terminal station";
      }
      inspectorRole.textContent = roleLabel;
      inspectorNeighbors.textContent = getNeighborsText(stationId);

      inspectorFromLink.href = `estimator.html?from=${encodeURIComponent(
        stationId
      )}`;
      inspectorToLink.href = `estimator.html?to=${encodeURIComponent(
        stationId
      )}`;
    }

    function renderCorridorLists() {
      listContainer.innerHTML = "";
      const keys =
        state.activeLine === "all"
          ? ["red", "blue", "green"]
          : [state.activeLine];

      keys.forEach((lineId) => {
        const line = LINES[lineId];
        const card = document.createElement("article");
        card.className = "corridor-section";
        card.id = `corridor-${lineId}`;

        const head = document.createElement("div");
        head.className = "corridor-section-head";

        const titleWrap = document.createElement("div");
        titleWrap.className = "corridor-head-title";

        const bar = document.createElement("div");
        bar.className = "corridor-badge-block";
        bar.style.background = line.color;

        const headingBox = document.createElement("div");
        const h2 = document.createElement("h2");
        h2.textContent = `${line.name} · ${line.corridor}`;
        const sub = document.createElement("p");
        sub.textContent = `${line.terminals[0]} ↔ ${line.terminals[1]} · ${line.stations.length} stations · approx. ${line.approxLengthKm} km`;
        headingBox.appendChild(h2);
        headingBox.appendChild(sub);

        titleWrap.appendChild(bar);
        titleWrap.appendChild(headingBox);

        const planBtn = document.createElement("a");
        planBtn.className = "btn btn--outline btn--sm";
        planBtn.href = `estimator.html?from=${encodeURIComponent(
          line.stations[0]
        )}&to=${encodeURIComponent(line.stations[line.stations.length - 1])}`;
        planBtn.textContent = "Estimate full line";

        head.appendChild(titleWrap);
        head.appendChild(planBtn);
        card.appendChild(head);

        const ol = document.createElement("ol");
        ol.className = "station-sequence-grid";

        line.stations.forEach((stId, idx) => {
          const li = document.createElement("li");
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className =
            "station-seq-btn" +
            (state.selectedStationId === stId ? " is-selected" : "");

          const num = document.createElement("span");
          num.className = "station-seq-num";
          num.textContent = String(idx + 1).padStart(2, "0");

          const body = document.createElement("span");
          body.className = "station-seq-body";

          const nm = document.createElement("span");
          nm.className = "station-seq-name";
          nm.textContent = getDisplayName(stId, lineId);

          const meta = document.createElement("span");
          meta.className = "station-seq-meta";
          const tags = [];
          if (idx === 0) tags.push("Start terminal");
          else if (idx === line.stations.length - 1) tags.push("End terminal");
          if (STATIONS[stId].interchange) {
            const others = getStationLines(stId)
              .filter((k) => k !== lineId)
              .map((k) => LINES[k].name);
            tags.push(`Interchange · ${others.join(", ")}`);
          }
          meta.textContent = tags.join(" · ") || line.name;

          body.appendChild(nm);
          body.appendChild(meta);
          btn.appendChild(num);
          btn.appendChild(body);

          btn.addEventListener("click", () => {
            state.selectedStationId = stId;
            renderAll();
            mapStage.scrollIntoView({ behavior: "smooth", block: "nearest" });
          });

          li.appendChild(btn);
          ol.appendChild(li);
        });

        card.appendChild(ol);
        listContainer.appendChild(card);
      });
    }

    function renderAll() {
      filterButtons.forEach((b) => {
        const active = b.getAttribute("data-line-filter") === state.activeLine;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });

      renderMetroMap(mapStage, {
        activeLine: state.activeLine,
        selectedStationId: state.selectedStationId,
        tooltipEl,
        onStationSelect: (stId) => {
          state.selectedStationId = stId;
          renderAll();
        }
      });

      updateInspector(state.selectedStationId);
      renderCorridorLists();
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeLine = btn.getAttribute("data-line-filter");
        // Keep selected station on filtered line if switching
        if (
          state.activeLine !== "all" &&
          !getStationLines(state.selectedStationId).includes(state.activeLine)
        ) {
          state.selectedStationId = LINES[state.activeLine].stations[0];
        }
        renderAll();
      });
    });

    renderAll();
  }

  /* ------------------------------------------------------------------------
     7. Journey Estimator & Animated Route-Highlight Transitions (estimator.html)
     ------------------------------------------------------------------------ */
  function initEstimatorPage() {
    const form = document.getElementById("estimator-form");
    const originSelect = document.getElementById("origin-select");
    const destSelect = document.getElementById("dest-select");
    const originSearch = document.getElementById("origin-search");
    const destSearch = document.getElementById("dest-search");
    const swapBtn = document.getElementById("swap-btn");
    const resetBtn = document.getElementById("reset-btn");
    const messageEl = document.getElementById("form-message");
    const mapStage = document.getElementById("estimator-map-stage");
    const tooltipEl = document.getElementById("estimator-map-tooltip");
    const summaryEl = document.getElementById("results-summary");
    const stripContainer = document.getElementById("journey-strip");
    const sampleButtons = document.querySelectorAll("[data-sample-trip]");

    if (!form || !originSelect || !destSelect || !mapStage) return;

    function populateSelect(selectEl, query, currentVal) {
      const q = (query || "").trim().toLowerCase();
      selectEl.innerHTML = "";

      const placeholder = document.createElement("option");
      placeholder.value = "";
      placeholder.textContent = q
        ? `Matching stations for "${query.trim()}"`
        : "Select a station...";
      selectEl.appendChild(placeholder);

      let matches = 0;
      ["red", "blue", "green"].forEach((lineId) => {
        const line = LINES[lineId];
        const group = document.createElement("optgroup");
        group.label = `${line.name} (${line.corridor})`;

        line.stations.forEach((stId) => {
          const st = STATIONS[stId];
          const label = getDisplayName(stId, lineId);
          const searchable = `${st.name} ${label} ${
            st.officialName || ""
          }`.toLowerCase();
          if (q && !searchable.includes(q)) return;

          const opt = document.createElement("option");
          opt.value = stId;
          opt.textContent =
            label + (st.interchange ? " (Interchange)" : "");
          group.appendChild(opt);
          matches += 1;
        });

        if (group.children.length > 0) {
          selectEl.appendChild(group);
        }
      });

      if (q && matches === 0) {
        placeholder.textContent = `No station found matching "${query.trim()}"`;
      }

      if (currentVal && STATIONS[currentVal]) {
        // Select first matching option with that value
        const matchOpt = Array.from(selectEl.options).find(
          (o) => o.value === currentVal
        );
        if (matchOpt) selectEl.value = currentVal;
      }
    }

    function showMessage(text, type) {
      messageEl.textContent = text;
      messageEl.className = `form-message is-${type}`;
    }

    function clearMessage() {
      messageEl.textContent = "";
      messageEl.className = "form-message";
    }

    function renderEmptyState() {
      summaryEl.innerHTML = "";
      stripContainer.innerHTML = `
        <div class="empty-state">
          <h3>Ready to visualize your route</h3>
          <p>Select a starting station and destination above, then choose Calculate Route to animate the corridor path, check interchange points, and view sample time and fare estimates.</p>
        </div>
      `;
      renderMetroMap(mapStage, {
        activeLine: "all",
        route: null,
        tooltipEl,
        onStationSelect: (stId) => {
          if (!originSelect.value) {
            originSelect.value = stId;
            showMessage(
              `Starting station set to ${STATIONS[stId].name}. Now select a destination station.`,
              "info"
            );
          } else if (originSelect.value === stId) {
            showMessage(
              "Origin and destination cannot be the same station. Please tap a different destination.",
              "error"
            );
          } else {
            destSelect.value = stId;
            calculateAndRender();
          }
        }
      });
    }

    function renderResults(route) {
      // Departure-board summary readout
      const transferSummary =
        route.interchanges.length === 0
          ? "Direct · No transfer"
          : route.interchanges
              .map(
                (ic) =>
                  `${STATIONS[ic.stationId].name} (${LINES[ic.fromLine].name} → ${LINES[ic.toLine].name})`
              )
              .join(" · ");

      summaryEl.innerHTML = `
        <div class="results-summary">
          <div class="results-summary-top">
            <div>
              <h2 class="results-route-title">
                <span>${STATIONS[route.originId].name}</span>
                <span aria-hidden="true">→</span>
                <span>${STATIONS[route.destId].name}</span>
              </h2>
              <p class="results-route-sub">${transferSummary}</p>
            </div>
            <div class="results-route-sub tabular">
              ${route.legs
                .map((l) => `${LINES[l.lineId].name}`)
                .join(" → ")}
            </div>
          </div>
          <div class="results-kpis">
            <div class="result-kpi">
              <div class="result-kpi-label">Stations Travelled</div>
              <div class="result-kpi-val tabular">${route.totalStops}</div>
              <div class="result-kpi-sub">Approx. ${route.approxKm} km (sample)</div>
            </div>
            <div class="result-kpi">
              <div class="result-kpi-label">Estimated Duration</div>
              <div class="result-kpi-val tabular">~${route.estMinutes} min</div>
              <div class="result-kpi-sub">Sample estimate incl. stops</div>
            </div>
            <div class="result-kpi">
              <div class="result-kpi-label">Estimated Fare</div>
              <div class="result-kpi-val tabular">₹${route.estFare}</div>
              <div class="result-kpi-sub">Sample Token/QR · ~₹${route.estSmartCardFare} card</div>
            </div>
            <div class="result-kpi">
              <div class="result-kpi-label">Interchanges</div>
              <div class="result-kpi-val tabular">${route.interchanges.length}</div>
              <div class="result-kpi-sub">${
                route.interchanges.length === 0
                  ? "Direct journey"
                  : STATIONS[route.interchanges[0].stationId].shortLabel ||
                    STATIONS[route.interchanges[0].stationId].name
              }</div>
            </div>
          </div>
        </div>
      `;

      // Animated schematic map with route highlights
      renderMetroMap(mapStage, {
        activeLine: "all",
        route,
        tooltipEl,
        onStationSelect: (stId) => {
          showMessage(
            `${STATIONS[stId].name} · ${getStationLines(stId)
              .map((k) => LINES[k].name)
              .join(" & ")}`,
            "info"
          );
        }
      });

      // Focused linear animated journey strip
      const card = document.createElement("div");
      card.className = "journey-strip-card";

      const head = document.createElement("div");
      head.className = "section-header";
      head.style.marginBottom = "12px";
      const hWrap = document.createElement("div");
      const h3 = document.createElement("h3");
      h3.style.margin = "0";
      h3.style.fontSize = "1.18rem";
      h3.style.fontWeight = "800";
      h3.textContent = "Step-by-step route sequence";
      const p = document.createElement("p");
      p.style.margin = "4px 0 0";
      p.style.fontSize = "0.88rem";
      p.style.color = "var(--ink-secondary)";
      p.textContent =
        "Follow each highlighted station stop in order. Transfer markers indicate where to change corridors.";
      hWrap.appendChild(h3);
      hWrap.appendChild(p);
      head.appendChild(hWrap);
      card.appendChild(head);

      let stagger = 0;
      route.legs.forEach((leg, legIndex) => {
        const line = LINES[leg.lineId];
        const legEl = document.createElement("section");
        legEl.className = "journey-leg";

        const legHead = document.createElement("div");
        legHead.className = "journey-leg-head";

        const legTitle = document.createElement("div");
        legTitle.className = "journey-leg-title";
        const sw = document.createElement("span");
        sw.className = "line-swatch";
        sw.style.background = line.color;
        sw.style.height = "8px";
        sw.style.width = "24px";
        legTitle.appendChild(sw);
        legTitle.appendChild(
          document.createTextNode(
            `Leg ${legIndex + 1}: ${line.name} ${leg.direction}`
          )
        );

        const legMeta = document.createElement("div");
        legMeta.className = "journey-leg-meta tabular";
        legMeta.textContent = `${leg.stops} ${
          leg.stops === 1 ? "stop" : "stops"
        } · ${getDisplayName(leg.from, leg.lineId)} to ${getDisplayName(
          leg.to,
          leg.lineId
        )}`;

        legHead.appendChild(legTitle);
        legHead.appendChild(legMeta);
        legEl.appendChild(legHead);

        const ol = document.createElement("ol");
        ol.className = "leg-track";

        leg.stations.forEach((stId, i) => {
          const isStart = legIndex === 0 && i === 0;
          const isEnd =
            legIndex === route.legs.length - 1 && i === leg.stations.length - 1;
          const isChangeExit =
            legIndex < route.legs.length - 1 && i === leg.stations.length - 1;
          const isChangeEnter = legIndex > 0 && i === 0;

          const li = document.createElement("li");
          let cls = "leg-stop";
          let role = `Stop ${i + 1}`;
          if (isStart) {
            cls += " leg-stop--origin";
            role = "Board here";
          } else if (isEnd) {
            cls += " leg-stop--dest";
            role = "Destination";
          } else if (isChangeExit) {
            cls += " leg-stop--transfer";
            role = "Change line";
          } else if (isChangeEnter) {
            cls += " leg-stop--transfer";
            role = "Continue on";
          }

          li.className = cls;
          li.style.animationDelay = `${Math.min(stagger * 55, 950)}ms`;
          stagger += 1;

          const dot = document.createElement("span");
          dot.className = "leg-stop-dot";
          dot.style.background = isStart
            ? "#c97a06"
            : isEnd
              ? "#c92a37"
              : isChangeExit || isChangeEnter
                ? "#f0a429"
                : line.color;

          const nameSpan = document.createElement("span");
          nameSpan.className = "leg-stop-name";
          nameSpan.textContent = getDisplayName(stId, leg.lineId);

          const roleSpan = document.createElement("span");
          roleSpan.className = "leg-stop-role";
          roleSpan.textContent = role;

          li.appendChild(dot);
          li.appendChild(nameSpan);
          li.appendChild(roleSpan);
          ol.appendChild(li);
        });

        legEl.appendChild(ol);

        if (legIndex < route.interchanges.length) {
          const ic = route.interchanges[legIndex];
          const banner = document.createElement("div");
          banner.className = "transfer-banner";
          banner.innerHTML = `<strong>Interchange at ${
            STATIONS[ic.stationId].name
          }:</strong> Follow concourse signage from ${
            LINES[ic.fromLine].name
          } to ${LINES[ic.toLine].name} platform (sample ~4 min transfer buffer included).`;
          legEl.appendChild(banner);
        }

        card.appendChild(legEl);
      });

      stripContainer.innerHTML = "";
      stripContainer.appendChild(card);
    }

    function calculateAndRender() {
      const originId = originSelect.value;
      const destId = destSelect.value;

      if (!originId || !destId) {
        showMessage(
          "Please select both a starting station and a destination station to calculate your route.",
          "error"
        );
        return;
      }
      if (originId === destId) {
        showMessage(
          "Starting station and destination cannot be the same. Please choose two different stations.",
          "error"
        );
        return;
      }

      const route = findShortestRoute(originId, destId);
      if (!route) {
        showMessage(
          "Unable to calculate a route between those stations. Please try again.",
          "error"
        );
        return;
      }

      clearMessage();
      renderResults(route);
    }

    // Initial selector population
    populateSelect(originSelect, "", "");
    populateSelect(destSelect, "", "");

    // Search filters narrow dropdown options dynamically
    originSearch.addEventListener("input", () => {
      populateSelect(originSelect, originSearch.value, originSelect.value);
    });
    destSearch.addEventListener("input", () => {
      populateSelect(destSelect, destSearch.value, destSelect.value);
    });

    // Clear duplicate error gently on change
    originSelect.addEventListener("change", () => {
      if (originSelect.value && originSelect.value === destSelect.value) {
        showMessage(
          "Origin and destination match. Pick a different station before calculating.",
          "error"
        );
      } else {
        clearMessage();
      }
    });

    destSelect.addEventListener("change", () => {
      if (destSelect.value && originSelect.value === destSelect.value) {
        showMessage(
          "Origin and destination match. Pick a different station before calculating.",
          "error"
        );
      } else {
        clearMessage();
      }
    });

    // Form submit
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      calculateAndRender();
    });

    // Swap origin and destination
    swapBtn.addEventListener("click", () => {
      const a = originSelect.value;
      const b = destSelect.value;
      originSearch.value = "";
      destSearch.value = "";
      populateSelect(originSelect, "", b);
      populateSelect(destSelect, "", a);
      swapBtn.classList.toggle("is-rotated");
      if (originSelect.value && destSelect.value && originSelect.value !== destSelect.value) {
        calculateAndRender();
      }
    });

    // Reset button
    resetBtn.addEventListener("click", () => {
      originSearch.value = "";
      destSearch.value = "";
      populateSelect(originSelect, "", "");
      populateSelect(destSelect, "", "");
      clearMessage();
      renderEmptyState();
    });

    // Quick sample trip buttons
    sampleButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const pair = btn.getAttribute("data-sample-trip").split(",");
        if (pair.length !== 2) return;
        originSearch.value = "";
        destSearch.value = "";
        populateSelect(originSelect, "", pair[0]);
        populateSelect(destSelect, "", pair[1]);
        calculateAndRender();
      });
    });

    // Handle URL parameters from index.html or lines.html
    const params = new URLSearchParams(window.location.search);
    const paramFrom = params.get("from");
    const paramTo = params.get("to");

    if (paramFrom && STATIONS[paramFrom]) {
      originSelect.value = paramFrom;
    }
    if (paramTo && STATIONS[paramTo]) {
      destSelect.value = paramTo;
    }

    if (
      paramFrom &&
      paramTo &&
      STATIONS[paramFrom] &&
      STATIONS[paramTo] &&
      paramFrom !== paramTo
    ) {
      calculateAndRender();
    } else if (paramFrom || paramTo) {
      renderEmptyState();
      showMessage(
        "Station pre-selected from the network map. Select the second station to visualize your route.",
        "info"
      );
    } else {
      // Load an inviting default demonstration route so the animated route highlight is immediately discoverable
      populateSelect(originSelect, "", "miyapur");
      populateSelect(destSelect, "", "hitec-city");
      calculateAndRender();
    }
  }

  /* ------------------------------------------------------------------------
     8. Initialize on DOM Ready
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initMobileMenu();
    initHomePreview();
    initLinesPage();
    initEstimatorPage();
  });
})();
