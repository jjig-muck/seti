// fetch-seti-assets.mjs에서 자동 추출된 실물 카드 256장 좌표·효과 매니페스트
export interface RawManifestEffects {
  credits?: number;
  energy?: number;
  data?: number;
  publicity?: number;
  move?: number;
  vp?: number;
  draw?: number;
  scan?: number;
  launchProbe?: boolean;
  rotateSolar?: boolean;
  traceYellow?: number;
  traceBlue?: number;
  traceRed?: number;
  incomeCredits?: number;
  incomeEnergy?: number;
  incomeCards?: number;
}
export interface RawManifestCard {
  id: string;
  rawId: string;
  nameEn: string;
  kind: 'base' | 'alien' | 'space_agency';
  cost: number;
  income: 'credits' | 'energy' | 'card';
  sector: 'red' | 'blue' | 'yellow' | 'black';
  freeAction: 'move' | 'publicity' | 'data' | 'credit';
  alienId?: string;
  sheet?: string;
  row?: number;
  col?: number;
  cols?: number;
  rows?: number;
  imagePath?: string;
  parsedEffects?: RawManifestEffects;
}
export const RAW_MANIFEST_CARDS: readonly RawManifestCard[] = [
  {
    "id": "b_39",
    "rawId": "39",
    "nameEn": "61 Virginis Observation",
    "kind": "base",
    "cost": 2,
    "income": "card",
    "sector": "blue",
    "freeAction": "move",
    "parsedEffects": {
      "scan": 2,
      "vp": 4,
      "publicity": 1
    },
    "sheet": "cards/cards-1.webp",
    "row": 0,
    "col": 0,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_128",
    "rawId": "128",
    "nameEn": "Advanced Navigation System",
    "kind": "base",
    "cost": 1,
    "income": "card",
    "sector": "blue",
    "freeAction": "publicity",
    "parsedEffects": {
      "energy": 1,
      "data": 1,
      "move": 1
    },
    "sheet": "cards/cards-1.webp",
    "row": 0,
    "col": 1,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_136",
    "rawId": "136",
    "nameEn": "Algonquin Radio Observatory",
    "kind": "base",
    "cost": 1,
    "income": "energy",
    "sector": "red",
    "freeAction": "data",
    "parsedEffects": {
      "scan": 4
    },
    "sheet": "cards/cards-1.webp",
    "row": 0,
    "col": 2,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_64",
    "rawId": "64",
    "nameEn": "ALICE",
    "kind": "base",
    "cost": 3,
    "income": "credits",
    "sector": "blue",
    "freeAction": "move",
    "parsedEffects": {
      "rotateSolar": true,
      "data": 2
    },
    "sheet": "cards/cards-1.webp",
    "row": 0,
    "col": 3,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_45",
    "rawId": "45",
    "nameEn": "Allen Telescope Array",
    "kind": "base",
    "cost": 2,
    "income": "card",
    "sector": "red",
    "freeAction": "publicity",
    "parsedEffects": {
      "scan": 2
    },
    "sheet": "cards/cards-1.webp",
    "row": 0,
    "col": 4,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_46",
    "rawId": "46",
    "nameEn": "ALMA Observatory",
    "kind": "base",
    "cost": 2,
    "income": "credits",
    "sector": "yellow",
    "freeAction": "move",
    "parsedEffects": {
      "scan": 2
    },
    "sheet": "cards/cards-1.webp",
    "row": 0,
    "col": 5,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_122",
    "rawId": "122",
    "nameEn": "Amateur Astronomers",
    "kind": "base",
    "cost": 2,
    "income": "energy",
    "sector": "black",
    "freeAction": "publicity",
    "sheet": "cards/cards-1.webp",
    "row": 0,
    "col": 6,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_97",
    "rawId": "97",
    "nameEn": "Apollo 11 Mission",
    "kind": "base",
    "cost": 3,
    "income": "energy",
    "sector": "blue",
    "freeAction": "data",
    "parsedEffects": {
      "rotateSolar": true,
      "vp": 2,
      "draw": 1
    },
    "sheet": "cards/cards-1.webp",
    "row": 0,
    "col": 7,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_55",
    "rawId": "55",
    "nameEn": "Arecibo Observatory",
    "kind": "base",
    "cost": 3,
    "income": "card",
    "sector": "yellow",
    "freeAction": "publicity",
    "parsedEffects": {
      "scan": 1
    },
    "sheet": "cards/cards-1.webp",
    "row": 0,
    "col": 8,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_129",
    "rawId": "129",
    "nameEn": "Asteroids Research",
    "kind": "base",
    "cost": 0,
    "income": "energy",
    "sector": "red",
    "freeAction": "move",
    "parsedEffects": {
      "data": 3
    },
    "sheet": "cards/cards-1.webp",
    "row": 0,
    "col": 9,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_123",
    "rawId": "123",
    "nameEn": "Asteroids Flyby",
    "kind": "base",
    "cost": 0,
    "income": "card",
    "sector": "red",
    "freeAction": "publicity",
    "parsedEffects": {
      "move": 1
    },
    "sheet": "cards/cards-1.webp",
    "row": 1,
    "col": 0,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_70",
    "rawId": "70",
    "nameEn": "ATLAS",
    "kind": "base",
    "cost": 3,
    "income": "credits",
    "sector": "red",
    "freeAction": "publicity",
    "parsedEffects": {
      "rotateSolar": true,
      "traceBlue": 3,
      "vp": 3,
      "data": 1
    },
    "sheet": "cards/cards-1.webp",
    "row": 1,
    "col": 1,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_15",
    "rawId": "15",
    "nameEn": "Atmospheric Entry",
    "kind": "base",
    "cost": 1,
    "income": "credits",
    "sector": "blue",
    "freeAction": "move",
    "parsedEffects": {
      "vp": 3,
      "data": 1,
      "draw": 1
    },
    "sheet": "cards/cards-1.webp",
    "row": 1,
    "col": 2,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_43",
    "rawId": "43",
    "nameEn": "Beta Pictoris Observation",
    "kind": "base",
    "cost": 1,
    "income": "energy",
    "sector": "blue",
    "freeAction": "move",
    "parsedEffects": {
      "scan": 1,
      "vp": 2,
      "publicity": 1
    },
    "sheet": "cards/cards-1.webp",
    "row": 1,
    "col": 4,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_56",
    "rawId": "56",
    "nameEn": "Breakthrough Listen",
    "kind": "base",
    "cost": 1,
    "income": "credits",
    "sector": "yellow",
    "freeAction": "publicity",
    "parsedEffects": {
      "move": 1,
      "scan": 1
    },
    "sheet": "cards/cards-1.webp",
    "row": 1,
    "col": 5,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_48",
    "rawId": "48",
    "nameEn": "Breakthrough Starshot",
    "kind": "base",
    "cost": 1,
    "income": "credits",
    "sector": "blue",
    "freeAction": "publicity",
    "parsedEffects": {
      "move": 1,
      "scan": 1
    },
    "sheet": "cards/cards-1.webp",
    "row": 1,
    "col": 6,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_49",
    "rawId": "49",
    "nameEn": "Breakthrough Watch",
    "kind": "base",
    "cost": 1,
    "income": "credits",
    "sector": "red",
    "freeAction": "publicity",
    "parsedEffects": {
      "move": 1,
      "scan": 1
    },
    "sheet": "cards/cards-1.webp",
    "row": 1,
    "col": 7,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_115",
    "rawId": "115",
    "nameEn": "Canadian Hydrogen Telescope",
    "kind": "base",
    "cost": 1,
    "income": "card",
    "sector": "red",
    "freeAction": "publicity",
    "parsedEffects": {
      "scan": 1,
      "data": 1
    },
    "sheet": "cards/cards-1.webp",
    "row": 1,
    "col": 8,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_80",
    "rawId": "80",
    "nameEn": "Cape Canaveral SFS",
    "kind": "base",
    "cost": 1,
    "income": "card",
    "sector": "black",
    "freeAction": "publicity",
    "parsedEffects": {
      "move": 3
    },
    "sheet": "cards/cards-1.webp",
    "row": 1,
    "col": 9,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_8",
    "rawId": "8",
    "nameEn": "Cassini Probe",
    "kind": "base",
    "cost": 3,
    "income": "energy",
    "sector": "red",
    "freeAction": "publicity",
    "parsedEffects": {
      "launchProbe": true,
      "draw": 1,
      "vp": 6,
      "publicity": 1
    },
    "sheet": "cards/cards-1.webp",
    "row": 2,
    "col": 0,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_88",
    "rawId": "88",
    "nameEn": "Chandra Space Observatory",
    "kind": "base",
    "cost": 2,
    "income": "energy",
    "sector": "blue",
    "freeAction": "move",
    "parsedEffects": {
      "scan": 2,
      "publicity": 2
    },
    "sheet": "cards/cards-1.webp",
    "row": 2,
    "col": 1,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_73",
    "rawId": "73",
    "nameEn": "Clean Space Initiative",
    "kind": "base",
    "cost": 1,
    "income": "credits",
    "sector": "yellow",
    "freeAction": "publicity",
    "sheet": "cards/cards-1.webp",
    "row": 2,
    "col": 2,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_124",
    "rawId": "124",
    "nameEn": "Cometary Encounter",
    "kind": "base",
    "cost": 1,
    "income": "energy",
    "sector": "yellow",
    "freeAction": "publicity",
    "parsedEffects": {
      "move": 2
    },
    "sheet": "cards/cards-1.webp",
    "row": 2,
    "col": 3,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_116",
    "rawId": "116",
    "nameEn": "Control Center",
    "kind": "base",
    "cost": 1,
    "income": "card",
    "sector": "black",
    "freeAction": "publicity",
    "parsedEffects": {
      "move": 3
    },
    "sheet": "cards/cards-1.webp",
    "row": 2,
    "col": 4,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_138",
    "rawId": "138",
    "nameEn": "Cornell University",
    "kind": "base",
    "cost": 1,
    "income": "card",
    "sector": "blue",
    "freeAction": "publicity",
    "parsedEffects": {
      "publicity": 1,
      "data": 1,
      "move": 1
    },
    "sheet": "cards/cards-1.webp",
    "row": 2,
    "col": 5,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_98",
    "rawId": "98",
    "nameEn": "Coronal Spectrograph",
    "kind": "base",
    "cost": 1,
    "income": "energy",
    "sector": "red",
    "freeAction": "data",
    "sheet": "cards/cards-1.webp",
    "row": 2,
    "col": 6,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_53",
    "rawId": "53",
    "nameEn": "Deep Synoptic Array",
    "kind": "base",
    "cost": 2,
    "income": "energy",
    "sector": "blue",
    "freeAction": "move",
    "parsedEffects": {
      "scan": 1
    },
    "sheet": "cards/cards-1.webp",
    "row": 2,
    "col": 7,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_16",
    "rawId": "16",
    "nameEn": "Dragonfly",
    "kind": "base",
    "cost": 1,
    "income": "credits",
    "sector": "blue",
    "freeAction": "move",
    "sheet": "cards/cards-1.webp",
    "row": 2,
    "col": 8,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_68",
    "rawId": "68",
    "nameEn": "DUNE",
    "kind": "base",
    "cost": 3,
    "income": "credits",
    "sector": "red",
    "freeAction": "publicity",
    "parsedEffects": {
      "rotateSolar": true,
      "traceBlue": 1
    },
    "sheet": "cards/cards-1.webp",
    "row": 2,
    "col": 9,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_57",
    "rawId": "57",
    "nameEn": "Effelsberg Telescope Construction",
    "kind": "base",
    "cost": 3,
    "income": "energy",
    "sector": "blue",
    "freeAction": "publicity",
    "parsedEffects": {
      "draw": 1,
      "rotateSolar": true
    },
    "sheet": "cards/cards-1.webp",
    "row": 3,
    "col": 0,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_99",
    "rawId": "99",
    "nameEn": "Electron Microscope",
    "kind": "base",
    "cost": 1,
    "income": "card",
    "sector": "yellow",
    "freeAction": "data",
    "sheet": "cards/cards-1.webp",
    "row": 3,
    "col": 1,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_126",
    "rawId": "126",
    "nameEn": "Euclid Telescope Construction",
    "kind": "base",
    "cost": 3,
    "income": "card",
    "sector": "blue",
    "freeAction": "publicity",
    "parsedEffects": {
      "rotateSolar": true
    },
    "sheet": "cards/cards-1.webp",
    "row": 3,
    "col": 2,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_12",
    "rawId": "12",
    "nameEn": "Europa Clipper",
    "kind": "base",
    "cost": 2,
    "income": "credits",
    "sector": "black",
    "freeAction": "publicity",
    "sheet": "cards/cards-1.webp",
    "row": 3,
    "col": 3,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_100",
    "rawId": "100",
    "nameEn": "Exascale Supercomputer",
    "kind": "base",
    "cost": 1,
    "income": "credits",
    "sector": "blue",
    "freeAction": "data",
    "sheet": "cards/cards-1.webp",
    "row": 3,
    "col": 4,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_75",
    "rawId": "75",
    "nameEn": "Extremophiles Study",
    "kind": "base",
    "cost": 2,
    "income": "credits",
    "sector": "black",
    "freeAction": "data",
    "parsedEffects": {
      "traceYellow": 1
    },
    "sheet": "cards/cards-1.webp",
    "row": 3,
    "col": 5,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_9",
    "rawId": "9",
    "nameEn": "Falcon Heavy",
    "kind": "base",
    "cost": 3,
    "income": "credits",
    "sector": "yellow",
    "freeAction": "move",
    "parsedEffects": {
      "launchProbe": true,
      "publicity": 1
    },
    "sheet": "cards/cards-1.webp",
    "row": 3,
    "col": 6,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_65",
    "rawId": "65",
    "nameEn": "FAST Telescope Construction",
    "kind": "base",
    "cost": 4,
    "income": "credits",
    "sector": "black",
    "freeAction": "move",
    "parsedEffects": {
      "scan": 2,
      "rotateSolar": true
    },
    "sheet": "cards/cards-1.webp",
    "row": 3,
    "col": 7,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_107",
    "rawId": "107",
    "nameEn": "First Black Hole Photo",
    "kind": "base",
    "cost": 2,
    "income": "energy",
    "sector": "red",
    "freeAction": "move",
    "parsedEffects": {
      "data": 2,
      "publicity": 2,
      "vp": 4
    },
    "sheet": "cards/cards-1.webp",
    "row": 3,
    "col": 8,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_71",
    "rawId": "71",
    "nameEn": "Focused Research",
    "kind": "base",
    "cost": 3,
    "income": "credits",
    "sector": "red",
    "freeAction": "publicity",
    "parsedEffects": {
      "rotateSolar": true
    },
    "sheet": "cards/cards-1.webp",
    "row": 3,
    "col": 9,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_90",
    "rawId": "90",
    "nameEn": "Fuel Tanks Construction",
    "kind": "base",
    "cost": 1,
    "income": "card",
    "sector": "blue",
    "freeAction": "data",
    "sheet": "cards/cards-1.webp",
    "row": 4,
    "col": 0,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_91",
    "rawId": "91",
    "nameEn": "Fusion Reactor",
    "kind": "base",
    "cost": 3,
    "income": "energy",
    "sector": "red",
    "freeAction": "publicity",
    "sheet": "cards/cards-1.webp",
    "row": 4,
    "col": 1,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_121",
    "rawId": "121",
    "nameEn": "Future Circular Collider",
    "kind": "base",
    "cost": 4,
    "income": "energy",
    "sector": "yellow",
    "freeAction": "move",
    "parsedEffects": {
      "data": 3,
      "rotateSolar": true
    },
    "sheet": "cards/cards-1.webp",
    "row": 4,
    "col": 2,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_4",
    "rawId": "4",
    "nameEn": "Galileo Mission",
    "kind": "base",
    "cost": 0,
    "income": "card",
    "sector": "red",
    "freeAction": "move",
    "parsedEffects": {
      "publicity": 1,
      "data": 1
    },
    "sheet": "cards/cards-1.webp",
    "row": 4,
    "col": 3,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_86",
    "rawId": "86",
    "nameEn": "Giant Magellan Telescope",
    "kind": "base",
    "cost": 1,
    "income": "energy",
    "sector": "red",
    "freeAction": "publicity",
    "parsedEffects": {
      "scan": 1
    },
    "sheet": "cards/cards-1.webp",
    "row": 4,
    "col": 4,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_66",
    "rawId": "66",
    "nameEn": "GMRT Telescope Construction",
    "kind": "base",
    "cost": 3,
    "income": "card",
    "sector": "yellow",
    "freeAction": "publicity",
    "parsedEffects": {
      "rotateSolar": true,
      "vp": 2,
      "energy": 1
    },
    "sheet": "cards/cards-1.webp",
    "row": 4,
    "col": 5,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_93",
    "rawId": "93",
    "nameEn": "Government Funding",
    "kind": "base",
    "cost": 3,
    "income": "credits",
    "sector": "yellow",
    "freeAction": "publicity",
    "sheet": "cards/cards-1.webp",
    "row": 4,
    "col": 6,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_11",
    "rawId": "11",
    "nameEn": "Grant",
    "kind": "base",
    "cost": 1,
    "income": "energy",
    "sector": "yellow",
    "freeAction": "publicity",
    "parsedEffects": {
      "draw": 1
    },
    "sheet": "cards/cards-1.webp",
    "row": 4,
    "col": 7,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_19",
    "rawId": "19",
    "nameEn": "Gravitational Slingshot",
    "kind": "base",
    "cost": 1,
    "income": "credits",
    "sector": "yellow",
    "freeAction": "publicity",
    "parsedEffects": {
      "move": 2
    },
    "sheet": "cards/cards-1.webp",
    "row": 4,
    "col": 8,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_30",
    "rawId": "30",
    "nameEn": "Great Observatories Project",
    "kind": "base",
    "cost": 2,
    "income": "card",
    "sector": "yellow",
    "freeAction": "move",
    "sheet": "cards/cards-1.webp",
    "row": 4,
    "col": 9,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_105",
    "rawId": "105",
    "nameEn": "Green Bank Telescope",
    "kind": "base",
    "cost": 2,
    "income": "credits",
    "sector": "black",
    "freeAction": "move",
    "parsedEffects": {
      "scan": 1,
      "traceRed": 4
    },
    "sheet": "cards/cards-1.webp",
    "row": 5,
    "col": 0,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_18",
    "rawId": "18",
    "nameEn": "Hayabusa",
    "kind": "base",
    "cost": 1,
    "income": "card",
    "sector": "black",
    "freeAction": "move",
    "sheet": "cards/cards-1.webp",
    "row": 5,
    "col": 1,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_134",
    "rawId": "134",
    "nameEn": "Herschel Space Observatory",
    "kind": "base",
    "cost": 1,
    "income": "card",
    "sector": "red",
    "freeAction": "move",
    "parsedEffects": {
      "scan": 1,
      "publicity": 2
    },
    "sheet": "cards/cards-1.webp",
    "row": 5,
    "col": 2,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_27",
    "rawId": "27",
    "nameEn": "Hubble Space Telescope",
    "kind": "base",
    "cost": 1,
    "income": "card",
    "sector": "red",
    "freeAction": "publicity",
    "parsedEffects": {
      "move": 1
    },
    "sheet": "cards/cards-1.webp",
    "row": 5,
    "col": 3,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_81",
    "rawId": "81",
    "nameEn": "International Collaboration",
    "kind": "base",
    "cost": 2,
    "income": "card",
    "sector": "yellow",
    "freeAction": "move",
    "sheet": "cards/cards-1.webp",
    "row": 5,
    "col": 4,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_59",
    "rawId": "59",
    "nameEn": "Ion Propulsion System",
    "kind": "base",
    "cost": 3,
    "income": "card",
    "sector": "red",
    "freeAction": "publicity",
    "parsedEffects": {
      "energy": 1,
      "rotateSolar": true
    },
    "sheet": "cards/cards-1.webp",
    "row": 5,
    "col": 5,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_79",
    "rawId": "79",
    "nameEn": "ISS",
    "kind": "base",
    "cost": 2,
    "income": "credits",
    "sector": "red",
    "freeAction": "data",
    "parsedEffects": {
      "publicity": 1,
      "credits": 1,
      "draw": 1,
      "vp": 5
    },
    "sheet": "cards/cards-1.webp",
    "row": 5,
    "col": 6,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_29",
    "rawId": "29",
    "nameEn": "James Webb Space Telescope",
    "kind": "base",
    "cost": 2,
    "income": "energy",
    "sector": "yellow",
    "freeAction": "publicity",
    "parsedEffects": {
      "move": 1
    },
    "sheet": "cards/cards-1.webp",
    "row": 5,
    "col": 7,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_82",
    "rawId": "82",
    "nameEn": "Johnson Space Center",
    "kind": "base",
    "cost": 1,
    "income": "energy",
    "sector": "yellow",
    "freeAction": "data",
    "parsedEffects": {
      "publicity": 4
    },
    "sheet": "cards/cards-1.webp",
    "row": 5,
    "col": 8,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_6",
    "rawId": "6",
    "nameEn": "Juno Probe",
    "kind": "base",
    "cost": 3,
    "income": "energy",
    "sector": "red",
    "freeAction": "data",
    "parsedEffects": {
      "launchProbe": true,
      "data": 1,
      "vp": 7,
      "publicity": 1
    },
    "sheet": "cards/cards-1.webp",
    "row": 5,
    "col": 9,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_35",
    "rawId": "35",
    "nameEn": "Jupiter Exploration Program",
    "kind": "base",
    "cost": 2,
    "income": "credits",
    "sector": "blue",
    "freeAction": "publicity",
    "parsedEffects": {
      "scan": 2,
      "vp": 4
    },
    "sheet": "cards/cards-1.webp",
    "row": 6,
    "col": 0,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_23",
    "rawId": "23",
    "nameEn": "Jupiter Flyby",
    "kind": "base",
    "cost": 1,
    "income": "energy",
    "sector": "blue",
    "freeAction": "publicity",
    "parsedEffects": {
      "move": 2
    },
    "sheet": "cards/cards-1.webp",
    "row": 6,
    "col": 1,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_40",
    "rawId": "40",
    "nameEn": "Kepler 22 Observation",
    "kind": "base",
    "cost": 2,
    "income": "credits",
    "sector": "red",
    "freeAction": "publicity",
    "parsedEffects": {
      "scan": 2
    },
    "sheet": "cards/cards-1.webp",
    "row": 6,
    "col": 2,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_28",
    "rawId": "28",
    "nameEn": "Kepler Space Telescope",
    "kind": "base",
    "cost": 2,
    "income": "credits",
    "sector": "blue",
    "freeAction": "publicity",
    "parsedEffects": {
      "move": 1
    },
    "sheet": "cards/cards-1.webp",
    "row": 6,
    "col": 3,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_69",
    "rawId": "69",
    "nameEn": "Large Hadron Collider",
    "kind": "base",
    "cost": 3,
    "income": "energy",
    "sector": "black",
    "freeAction": "move",
    "parsedEffects": {
      "data": 1,
      "rotateSolar": true
    },
    "sheet": "cards/cards-1.webp",
    "row": 6,
    "col": 4,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_25",
    "rawId": "25",
    "nameEn": "Lightsail",
    "kind": "base",
    "cost": 2,
    "income": "credits",
    "sector": "red",
    "freeAction": "publicity",
    "parsedEffects": {
      "move": 4
    },
    "sheet": "cards/cards-1.webp",
    "row": 6,
    "col": 5,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_102",
    "rawId": "102",
    "nameEn": "Linguistic Analysis",
    "kind": "base",
    "cost": 2,
    "income": "credits",
    "sector": "blue",
    "freeAction": "data",
    "parsedEffects": {
      "publicity": 3,
      "traceYellow": 1
    },
    "sheet": "cards/cards-1.webp",
    "row": 6,
    "col": 6,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_51",
    "rawId": "51",
    "nameEn": "Lovell Telescope",
    "kind": "base",
    "cost": 3,
    "income": "energy",
    "sector": "red",
    "freeAction": "move",
    "parsedEffects": {
      "data": 1,
      "scan": 1,
      "vp": 3,
      "draw": 1
    },
    "sheet": "cards/cards-1.webp",
    "row": 6,
    "col": 7,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_130",
    "rawId": "130",
    "nameEn": "Low-Cost Space Launch",
    "kind": "base",
    "cost": 1,
    "income": "energy",
    "sector": "yellow",
    "freeAction": "publicity",
    "parsedEffects": {
      "launchProbe": true
    },
    "sheet": "cards/cards-1.webp",
    "row": 6,
    "col": 8,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_109",
    "rawId": "109",
    "nameEn": "Low-Power Microprocessors",
    "kind": "base",
    "cost": 3,
    "income": "card",
    "sector": "yellow",
    "freeAction": "data",
    "parsedEffects": {
      "energy": 1,
      "rotateSolar": true
    },
    "sheet": "cards/cards-1.webp",
    "row": 6,
    "col": 9,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_2",
    "rawId": "2",
    "nameEn": "Mariner 10 Mission",
    "kind": "base",
    "cost": 0,
    "income": "credits",
    "sector": "blue",
    "freeAction": "move",
    "parsedEffects": {
      "draw": 1,
      "publicity": 1
    },
    "sheet": "cards/cards-2.webp",
    "row": 0,
    "col": 0,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_34",
    "rawId": "34",
    "nameEn": "Mars Exploration Program",
    "kind": "base",
    "cost": 2,
    "income": "card",
    "sector": "blue",
    "freeAction": "move",
    "parsedEffects": {
      "scan": 2,
      "vp": 4
    },
    "sheet": "cards/cards-2.webp",
    "row": 0,
    "col": 1,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_22",
    "rawId": "22",
    "nameEn": "Mars Flyby",
    "kind": "base",
    "cost": 1,
    "income": "energy",
    "sector": "yellow",
    "freeAction": "data",
    "parsedEffects": {
      "move": 2
    },
    "sheet": "cards/cards-2.webp",
    "row": 0,
    "col": 2,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_14",
    "rawId": "14",
    "nameEn": "Mars Science Laboratory",
    "kind": "base",
    "cost": 2,
    "income": "credits",
    "sector": "red",
    "freeAction": "move",
    "parsedEffects": {
      "publicity": 1,
      "data": 2
    },
    "sheet": "cards/cards-2.webp",
    "row": 0,
    "col": 3,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_32",
    "rawId": "32",
    "nameEn": "Mercury Exploration Program",
    "kind": "base",
    "cost": 2,
    "income": "credits",
    "sector": "yellow",
    "freeAction": "publicity",
    "parsedEffects": {
      "scan": 2,
      "vp": 4
    },
    "sheet": "cards/cards-2.webp",
    "row": 0,
    "col": 4,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_20",
    "rawId": "20",
    "nameEn": "Mercury Flyby",
    "kind": "base",
    "cost": 1,
    "income": "energy",
    "sector": "red",
    "freeAction": "publicity",
    "parsedEffects": {
      "move": 2
    },
    "sheet": "cards/cards-2.webp",
    "row": 0,
    "col": 5,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_7",
    "rawId": "7",
    "nameEn": "MESSENGER Probe",
    "kind": "base",
    "cost": 3,
    "income": "card",
    "sector": "yellow",
    "freeAction": "publicity",
    "parsedEffects": {
      "launchProbe": true,
      "move": 1,
      "vp": 7,
      "publicity": 1
    },
    "sheet": "cards/cards-2.webp",
    "row": 0,
    "col": 6,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_77",
    "rawId": "77",
    "nameEn": "NASA Astrobiology Institute",
    "kind": "base",
    "cost": 1,
    "income": "card",
    "sector": "yellow",
    "freeAction": "publicity",
    "parsedEffects": {
      "publicity": 1,
      "data": 3
    },
    "sheet": "cards/cards-2.webp",
    "row": 0,
    "col": 7,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_92",
    "rawId": "92",
    "nameEn": "NASA Image of the Day",
    "kind": "base",
    "cost": 3,
    "income": "card",
    "sector": "blue",
    "freeAction": "data",
    "parsedEffects": {
      "publicity": 2
    },
    "sheet": "cards/cards-2.webp",
    "row": 0,
    "col": 8,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_76",
    "rawId": "76",
    "nameEn": "NASA Research Center",
    "kind": "base",
    "cost": 1,
    "income": "card",
    "sector": "blue",
    "freeAction": "move",
    "parsedEffects": {
      "energy": 1,
      "publicity": 1,
      "draw": 1
    },
    "sheet": "cards/cards-2.webp",
    "row": 0,
    "col": 9,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_95",
    "rawId": "95",
    "nameEn": "Near-Earth Asteroids Survey",
    "kind": "base",
    "cost": 2,
    "income": "energy",
    "sector": "yellow",
    "freeAction": "data",
    "parsedEffects": {
      "publicity": 2,
      "vp": 5,
      "draw": 1
    },
    "sheet": "cards/cards-2.webp",
    "row": 1,
    "col": 0,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_127",
    "rawId": "127",
    "nameEn": "NEAR Shoemaker",
    "kind": "base",
    "cost": 1,
    "income": "credits",
    "sector": "yellow",
    "freeAction": "data",
    "parsedEffects": {
      "publicity": 2
    },
    "sheet": "cards/cards-2.webp",
    "row": 1,
    "col": 1,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_89",
    "rawId": "89",
    "nameEn": "NIAC Program",
    "kind": "base",
    "cost": 2,
    "income": "credits",
    "sector": "blue",
    "freeAction": "publicity",
    "parsedEffects": {
      "draw": 4
    },
    "sheet": "cards/cards-2.webp",
    "row": 1,
    "col": 2,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_135",
    "rawId": "135",
    "nameEn": "Noto Radio Observatory",
    "kind": "base",
    "cost": 2,
    "income": "energy",
    "sector": "blue",
    "freeAction": "move",
    "parsedEffects": {
      "publicity": 1,
      "scan": 1
    },
    "sheet": "cards/cards-2.webp",
    "row": 1,
    "col": 3,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_10",
    "rawId": "10",
    "nameEn": "ODINUS Mission",
    "kind": "base",
    "cost": 3,
    "income": "energy",
    "sector": "black",
    "freeAction": "data",
    "parsedEffects": {
      "rotateSolar": true,
      "vp": 5,
      "draw": 1
    },
    "sheet": "cards/cards-2.webp",
    "row": 1,
    "col": 4,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_62",
    "rawId": "62",
    "nameEn": "Onsala Telescope Construction",
    "kind": "base",
    "cost": 3,
    "income": "credits",
    "sector": "red",
    "freeAction": "data",
    "parsedEffects": {
      "rotateSolar": true,
      "traceRed": 1
    },
    "sheet": "cards/cards-2.webp",
    "row": 1,
    "col": 5,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_133",
    "rawId": "133",
    "nameEn": "Optimal Launch Window",
    "kind": "base",
    "cost": 2,
    "income": "card",
    "sector": "red",
    "freeAction": "data",
    "parsedEffects": {
      "launchProbe": true
    },
    "sheet": "cards/cards-2.webp",
    "row": 1,
    "col": 6,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_120",
    "rawId": "120",
    "nameEn": "Orbiting Lagrange Point",
    "kind": "base",
    "cost": 1,
    "income": "credits",
    "sector": "black",
    "freeAction": "move",
    "sheet": "cards/cards-2.webp",
    "row": 1,
    "col": 7,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_17",
    "rawId": "17",
    "nameEn": "OSIRIS-REx",
    "kind": "base",
    "cost": 1,
    "income": "energy",
    "sector": "yellow",
    "freeAction": "move",
    "sheet": "cards/cards-2.webp",
    "row": 1,
    "col": 8,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_52",
    "rawId": "52",
    "nameEn": "Parkes Observatory",
    "kind": "base",
    "cost": 2,
    "income": "card",
    "sector": "yellow",
    "freeAction": "move",
    "parsedEffects": {
      "scan": 1
    },
    "sheet": "cards/cards-2.webp",
    "row": 1,
    "col": 9,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_13",
    "rawId": "13",
    "nameEn": "Perseverance Rover",
    "kind": "base",
    "cost": 1,
    "income": "card",
    "sector": "blue",
    "freeAction": "publicity",
    "sheet": "cards/cards-2.webp",
    "row": 2,
    "col": 0,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_1",
    "rawId": "1",
    "nameEn": "Pioneer 11 Mission",
    "kind": "base",
    "cost": 0,
    "income": "energy",
    "sector": "yellow",
    "freeAction": "move",
    "parsedEffects": {
      "data": 1,
      "vp": 4
    },
    "sheet": "cards/cards-2.webp",
    "row": 2,
    "col": 1,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_119",
    "rawId": "119",
    "nameEn": "PIXL",
    "kind": "base",
    "cost": 3,
    "income": "energy",
    "sector": "blue",
    "freeAction": "data",
    "parsedEffects": {
      "rotateSolar": true
    },
    "sheet": "cards/cards-2.webp",
    "row": 2,
    "col": 2,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_114",
    "rawId": "114",
    "nameEn": "Planet Hunters",
    "kind": "base",
    "cost": 1,
    "income": "energy",
    "sector": "red",
    "freeAction": "publicity",
    "parsedEffects": {
      "draw": 1
    },
    "sheet": "cards/cards-2.webp",
    "row": 2,
    "col": 3,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_112",
    "rawId": "112",
    "nameEn": "Planetary Geologic Mapping",
    "kind": "base",
    "cost": 3,
    "income": "energy",
    "sector": "yellow",
    "freeAction": "publicity",
    "parsedEffects": {
      "rotateSolar": true,
      "vp": 3,
      "data": 1
    },
    "sheet": "cards/cards-2.webp",
    "row": 2,
    "col": 4,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_118",
    "rawId": "118",
    "nameEn": "PLATO",
    "kind": "base",
    "cost": 1,
    "income": "credits",
    "sector": "yellow",
    "freeAction": "data",
    "parsedEffects": {
      "scan": 3
    },
    "sheet": "cards/cards-2.webp",
    "row": 2,
    "col": 5,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_94",
    "rawId": "94",
    "nameEn": "Popularization of Science",
    "kind": "base",
    "cost": 2,
    "income": "credits",
    "sector": "red",
    "freeAction": "data",
    "parsedEffects": {
      "publicity": 7
    },
    "sheet": "cards/cards-2.webp",
    "row": 2,
    "col": 6,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_74",
    "rawId": "74",
    "nameEn": "Pre-launch Testing",
    "kind": "base",
    "cost": 2,
    "income": "card",
    "sector": "yellow",
    "freeAction": "publicity",
    "parsedEffects": {
      "launchProbe": true
    },
    "sheet": "cards/cards-2.webp",
    "row": 2,
    "col": 7,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_110",
    "rawId": "110",
    "nameEn": "Press Statement",
    "kind": "base",
    "cost": 1,
    "income": "credits",
    "sector": "red",
    "freeAction": "data",
    "parsedEffects": {
      "publicity": 3
    },
    "sheet": "cards/cards-2.webp",
    "row": 2,
    "col": 8,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_42",
    "rawId": "42",
    "nameEn": "Procyon Observation",
    "kind": "base",
    "cost": 2,
    "income": "card",
    "sector": "yellow",
    "freeAction": "publicity",
    "parsedEffects": {
      "scan": 2
    },
    "sheet": "cards/cards-2.webp",
    "row": 2,
    "col": 9,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_87",
    "rawId": "87",
    "nameEn": "Project Longshot",
    "kind": "base",
    "cost": 3,
    "income": "card",
    "sector": "yellow",
    "freeAction": "move",
    "parsedEffects": {
      "rotateSolar": true,
      "vp": 3,
      "energy": 1
    },
    "sheet": "cards/cards-2.webp",
    "row": 3,
    "col": 0,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_37",
    "rawId": "37",
    "nameEn": "Proxima Centauri Observation",
    "kind": "base",
    "cost": 2,
    "income": "credits",
    "sector": "yellow",
    "freeAction": "move",
    "parsedEffects": {
      "scan": 2,
      "vp": 4,
      "publicity": 1
    },
    "sheet": "cards/cards-2.webp",
    "row": 3,
    "col": 1,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_61",
    "rawId": "61",
    "nameEn": "Quantum Computer",
    "kind": "base",
    "cost": 3,
    "income": "card",
    "sector": "black",
    "freeAction": "publicity",
    "parsedEffects": {
      "rotateSolar": true
    },
    "sheet": "cards/cards-2.webp",
    "row": 3,
    "col": 2,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_111",
    "rawId": "111",
    "nameEn": "Roman Space Telescope",
    "kind": "base",
    "cost": 3,
    "income": "energy",
    "sector": "red",
    "freeAction": "publicity",
    "parsedEffects": {
      "rotateSolar": true,
      "data": 2
    },
    "sheet": "cards/cards-2.webp",
    "row": 3,
    "col": 3,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_104",
    "rawId": "104",
    "nameEn": "Rosetta Probe",
    "kind": "base",
    "cost": 2,
    "income": "energy",
    "sector": "blue",
    "freeAction": "publicity",
    "parsedEffects": {
      "launchProbe": true,
      "vp": 3,
      "data": 1
    },
    "sheet": "cards/cards-2.webp",
    "row": 3,
    "col": 4,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_84",
    "rawId": "84",
    "nameEn": "Sample Return",
    "kind": "base",
    "cost": 1,
    "income": "energy",
    "sector": "blue",
    "freeAction": "publicity",
    "sheet": "cards/cards-2.webp",
    "row": 3,
    "col": 5,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_36",
    "rawId": "36",
    "nameEn": "Saturn Exploration Program",
    "kind": "base",
    "cost": 2,
    "income": "card",
    "sector": "blue",
    "freeAction": "publicity",
    "parsedEffects": {
      "scan": 2,
      "vp": 4
    },
    "sheet": "cards/cards-2.webp",
    "row": 3,
    "col": 6,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_24",
    "rawId": "24",
    "nameEn": "Saturn Flyby",
    "kind": "base",
    "cost": 2,
    "income": "card",
    "sector": "red",
    "freeAction": "data",
    "parsedEffects": {
      "move": 3
    },
    "sheet": "cards/cards-2.webp",
    "row": 3,
    "col": 7,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_72",
    "rawId": "72",
    "nameEn": "Scientific Cooperation",
    "kind": "base",
    "cost": 3,
    "income": "energy",
    "sector": "blue",
    "freeAction": "data",
    "parsedEffects": {
      "rotateSolar": true
    },
    "sheet": "cards/cards-2.webp",
    "row": 3,
    "col": 8,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_137",
    "rawId": "137",
    "nameEn": "SETI Data Archive",
    "kind": "base",
    "cost": 1,
    "income": "energy",
    "sector": "black",
    "freeAction": "publicity",
    "parsedEffects": {
      "data": 2
    },
    "sheet": "cards/cards-2.webp",
    "row": 3,
    "col": 9,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_78",
    "rawId": "78",
    "nameEn": "SETI Institute",
    "kind": "base",
    "cost": 2,
    "income": "energy",
    "sector": "red",
    "freeAction": "data",
    "parsedEffects": {
      "publicity": 1,
      "data": 2,
      "draw": 1,
      "vp": 4
    },
    "sheet": "cards/cards-2.webp",
    "row": 4,
    "col": 0,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_108",
    "rawId": "108",
    "nameEn": "SETI@Home",
    "kind": "base",
    "cost": 1,
    "income": "credits",
    "sector": "black",
    "freeAction": "data",
    "sheet": "cards/cards-2.webp",
    "row": 4,
    "col": 1,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_63",
    "rawId": "63",
    "nameEn": "SHERLOC",
    "kind": "base",
    "cost": 3,
    "income": "credits",
    "sector": "blue",
    "freeAction": "move",
    "parsedEffects": {
      "rotateSolar": true,
      "traceYellow": 1
    },
    "sheet": "cards/cards-2.webp",
    "row": 4,
    "col": 2,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_41",
    "rawId": "41",
    "nameEn": "Sirius A Observation",
    "kind": "base",
    "cost": 2,
    "income": "energy",
    "sector": "red",
    "freeAction": "move",
    "parsedEffects": {
      "scan": 2,
      "vp": 4,
      "publicity": 1
    },
    "sheet": "cards/cards-2.webp",
    "row": 4,
    "col": 3,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_113",
    "rawId": "113",
    "nameEn": "Solvay Conference",
    "kind": "base",
    "cost": 2,
    "income": "card",
    "sector": "blue",
    "freeAction": "data",
    "parsedEffects": {
      "publicity": 2
    },
    "sheet": "cards/cards-2.webp",
    "row": 4,
    "col": 4,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_31",
    "rawId": "31",
    "nameEn": "Space Launch System",
    "kind": "base",
    "cost": 2,
    "income": "card",
    "sector": "yellow",
    "freeAction": "data",
    "parsedEffects": {
      "launchProbe": true,
      "move": 1,
      "credits": 1
    },
    "sheet": "cards/cards-2.webp",
    "row": 4,
    "col": 5,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_132",
    "rawId": "132",
    "nameEn": "Space Shuttle",
    "kind": "base",
    "cost": 3,
    "income": "card",
    "sector": "black",
    "freeAction": "move",
    "parsedEffects": {
      "launchProbe": true,
      "publicity": 2,
      "vp": 3,
      "credits": 1
    },
    "sheet": "cards/cards-2.webp",
    "row": 4,
    "col": 6,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_50",
    "rawId": "50",
    "nameEn": "Square Kilometre Array",
    "kind": "base",
    "cost": 3,
    "income": "credits",
    "sector": "blue",
    "freeAction": "publicity",
    "parsedEffects": {
      "scan": 3
    },
    "sheet": "cards/cards-2.webp",
    "row": 4,
    "col": 7,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_85",
    "rawId": "85",
    "nameEn": "Starship",
    "kind": "base",
    "cost": 4,
    "income": "credits",
    "sector": "red",
    "freeAction": "publicity",
    "parsedEffects": {
      "launchProbe": true,
      "rotateSolar": true
    },
    "sheet": "cards/cards-2.webp",
    "row": 4,
    "col": 8,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_106",
    "rawId": "106",
    "nameEn": "Strategic Planning",
    "kind": "base",
    "cost": 1,
    "income": "credits",
    "sector": "yellow",
    "freeAction": "move",
    "parsedEffects": {
      "vp": 2,
      "draw": 1,
      "publicity": 2
    },
    "sheet": "cards/cards-2.webp",
    "row": 4,
    "col": 9,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_96",
    "rawId": "96",
    "nameEn": "Tardigrades Study",
    "kind": "base",
    "cost": 2,
    "income": "energy",
    "sector": "yellow",
    "freeAction": "move",
    "parsedEffects": {
      "publicity": 1,
      "data": 1,
      "draw": 1,
      "traceYellow": 4
    },
    "sheet": "cards/cards-2.webp",
    "row": 5,
    "col": 0,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_131",
    "rawId": "131",
    "nameEn": "Telescope Modernization",
    "kind": "base",
    "cost": 1,
    "income": "credits",
    "sector": "red",
    "freeAction": "data",
    "parsedEffects": {
      "draw": 1,
      "publicity": 1,
      "data": 1
    },
    "sheet": "cards/cards-2.webp",
    "row": 5,
    "col": 1,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_101",
    "rawId": "101",
    "nameEn": "Telescope Time Allocation",
    "kind": "base",
    "cost": 2,
    "income": "energy",
    "sector": "yellow",
    "freeAction": "publicity",
    "parsedEffects": {
      "scan": 3
    },
    "sheet": "cards/cards-2.webp",
    "row": 5,
    "col": 2,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_26",
    "rawId": "26",
    "nameEn": "Through the Asteroid Belt",
    "kind": "base",
    "cost": 1,
    "income": "card",
    "sector": "blue",
    "freeAction": "data",
    "parsedEffects": {
      "move": 2
    },
    "sheet": "cards/cards-2.webp",
    "row": 5,
    "col": 3,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_125",
    "rawId": "125",
    "nameEn": "Trajectory Correction",
    "kind": "base",
    "cost": 1,
    "income": "card",
    "sector": "blue",
    "freeAction": "data",
    "parsedEffects": {
      "move": 1
    },
    "sheet": "cards/cards-2.webp",
    "row": 5,
    "col": 4,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_60",
    "rawId": "60",
    "nameEn": "Trident Probe",
    "kind": "base",
    "cost": 2,
    "income": "card",
    "sector": "blue",
    "freeAction": "publicity",
    "parsedEffects": {
      "launchProbe": true,
      "vp": 4,
      "data": 1
    },
    "sheet": "cards/cards-2.webp",
    "row": 5,
    "col": 5,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_58",
    "rawId": "58",
    "nameEn": "Uranus Orbiter and Probe",
    "kind": "base",
    "cost": 2,
    "income": "credits",
    "sector": "red",
    "freeAction": "publicity",
    "parsedEffects": {
      "launchProbe": true,
      "vp": 3,
      "draw": 1
    },
    "sheet": "cards/cards-2.webp",
    "row": 5,
    "col": 6,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_44",
    "rawId": "44",
    "nameEn": "Vega Observation",
    "kind": "base",
    "cost": 1,
    "income": "credits",
    "sector": "red",
    "freeAction": "publicity",
    "parsedEffects": {
      "scan": 1
    },
    "sheet": "cards/cards-2.webp",
    "row": 5,
    "col": 7,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_5",
    "rawId": "5",
    "nameEn": "Venera Probe",
    "kind": "base",
    "cost": 3,
    "income": "credits",
    "sector": "blue",
    "freeAction": "move",
    "parsedEffects": {
      "launchProbe": true,
      "publicity": 2,
      "vp": 7
    },
    "sheet": "cards/cards-2.webp",
    "row": 5,
    "col": 8,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_33",
    "rawId": "33",
    "nameEn": "Venus Exploration Program",
    "kind": "base",
    "cost": 2,
    "income": "energy",
    "sector": "red",
    "freeAction": "move",
    "parsedEffects": {
      "scan": 2,
      "vp": 4
    },
    "sheet": "cards/cards-2.webp",
    "row": 5,
    "col": 9,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_21",
    "rawId": "21",
    "nameEn": "Venus Flyby",
    "kind": "base",
    "cost": 1,
    "income": "credits",
    "sector": "yellow",
    "freeAction": "publicity",
    "parsedEffects": {
      "move": 2
    },
    "sheet": "cards/cards-2.webp",
    "row": 6,
    "col": 0,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_54",
    "rawId": "54",
    "nameEn": "VERITAS Telescopes",
    "kind": "base",
    "cost": 2,
    "income": "credits",
    "sector": "red",
    "freeAction": "move",
    "parsedEffects": {
      "scan": 1
    },
    "sheet": "cards/cards-2.webp",
    "row": 6,
    "col": 1,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_47",
    "rawId": "47",
    "nameEn": "Very Large Array",
    "kind": "base",
    "cost": 2,
    "income": "energy",
    "sector": "yellow",
    "freeAction": "publicity",
    "parsedEffects": {
      "scan": 2
    },
    "sheet": "cards/cards-2.webp",
    "row": 6,
    "col": 2,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_3",
    "rawId": "3",
    "nameEn": "Voyager 2 Mission",
    "kind": "base",
    "cost": 0,
    "income": "card",
    "sector": "yellow",
    "freeAction": "move",
    "parsedEffects": {
      "energy": 1,
      "credits": 1
    },
    "sheet": "cards/cards-2.webp",
    "row": 6,
    "col": 3,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_103",
    "rawId": "103",
    "nameEn": "Westerbork Synthesis Radio Telescope",
    "kind": "base",
    "cost": 3,
    "income": "energy",
    "sector": "yellow",
    "freeAction": "data",
    "parsedEffects": {
      "rotateSolar": true,
      "vp": 9
    },
    "sheet": "cards/cards-2.webp",
    "row": 6,
    "col": 4,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_83",
    "rawId": "83",
    "nameEn": "Wow! Signal",
    "kind": "base",
    "cost": 2,
    "income": "energy",
    "sector": "blue",
    "freeAction": "move",
    "parsedEffects": {
      "publicity": 1,
      "scan": 2
    },
    "sheet": "cards/cards-2.webp",
    "row": 6,
    "col": 5,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_67",
    "rawId": "67",
    "nameEn": "Yevpatoria Telescope Construction",
    "kind": "base",
    "cost": 3,
    "income": "card",
    "sector": "blue",
    "freeAction": "move",
    "parsedEffects": {
      "publicity": 1,
      "rotateSolar": true
    },
    "sheet": "cards/cards-2.webp",
    "row": 6,
    "col": 6,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_117",
    "rawId": "117",
    "nameEn": "Lunar Gateway",
    "kind": "base",
    "cost": 3,
    "income": "card",
    "sector": "red",
    "freeAction": "publicity",
    "parsedEffects": {
      "launchProbe": true,
      "energy": 1
    },
    "sheet": "cards/cards-2.webp",
    "row": 6,
    "col": 7,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_SE_EN_01",
    "rawId": "SE EN 01",
    "nameEn": "Not a planet since 2006",
    "kind": "base",
    "cost": 0,
    "income": "card",
    "sector": "red",
    "freeAction": "move",
    "sheet": "cards/cards-2.webp",
    "row": 6,
    "col": 8,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "b_SE_EN_02",
    "rawId": "SE EN 02",
    "nameEn": "Gateway to Mars",
    "kind": "base",
    "cost": 1,
    "income": "credits",
    "sector": "blue",
    "freeAction": "data",
    "parsedEffects": {
      "publicity": 2,
      "vp": 5
    },
    "sheet": "cards/cards-2.webp",
    "row": 6,
    "col": 9,
    "cols": 10,
    "rows": 7
  },
  {
    "id": "a_ET_20",
    "rawId": "ET.20",
    "nameEn": "Amazing Uncertainty",
    "kind": "alien",
    "cost": 1,
    "income": "energy",
    "sector": "yellow",
    "freeAction": "publicity",
    "alienId": "anomalies",
    "parsedEffects": {
      "scan": 1
    },
    "sheet": "aliens/anomalies.webp",
    "row": 0,
    "col": 0,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_17",
    "rawId": "ET.17",
    "nameEn": "Are we Being Observed?",
    "kind": "alien",
    "cost": 1,
    "income": "card",
    "sector": "yellow",
    "freeAction": "credit",
    "alienId": "anomalies",
    "parsedEffects": {
      "vp": 3,
      "publicity": 2
    },
    "sheet": "aliens/anomalies.webp",
    "row": 0,
    "col": 1,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_12",
    "rawId": "ET.12",
    "nameEn": "Close-up View",
    "kind": "alien",
    "cost": 1,
    "income": "credits",
    "sector": "red",
    "freeAction": "publicity",
    "alienId": "anomalies",
    "parsedEffects": {
      "move": 5
    },
    "sheet": "aliens/anomalies.webp",
    "row": 0,
    "col": 2,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_13",
    "rawId": "ET.13",
    "nameEn": "Concerned People",
    "kind": "alien",
    "cost": 1,
    "income": "credits",
    "sector": "yellow",
    "freeAction": "credit",
    "alienId": "anomalies",
    "parsedEffects": {
      "publicity": 1,
      "energy": 1,
      "draw": 1,
      "vp": 3
    },
    "sheet": "aliens/anomalies.webp",
    "row": 0,
    "col": 3,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_16",
    "rawId": "ET.16",
    "nameEn": "Flooding the Media Space",
    "kind": "alien",
    "cost": 1,
    "income": "credits",
    "sector": "red",
    "freeAction": "credit",
    "alienId": "anomalies",
    "sheet": "aliens/anomalies.webp",
    "row": 0,
    "col": 4,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_14",
    "rawId": "ET.14",
    "nameEn": "Listening Carefully",
    "kind": "alien",
    "cost": 2,
    "income": "card",
    "sector": "red",
    "freeAction": "credit",
    "alienId": "anomalies",
    "parsedEffects": {
      "scan": 1
    },
    "sheet": "aliens/anomalies.webp",
    "row": 1,
    "col": 0,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_18",
    "rawId": "ET.18",
    "nameEn": "Message Capsule",
    "kind": "alien",
    "cost": 2,
    "income": "credits",
    "sector": "blue",
    "freeAction": "credit",
    "alienId": "anomalies",
    "parsedEffects": {
      "rotateSolar": true
    },
    "sheet": "aliens/anomalies.webp",
    "row": 1,
    "col": 1,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_19",
    "rawId": "ET.19",
    "nameEn": "New Physics",
    "kind": "alien",
    "cost": 1,
    "income": "energy",
    "sector": "black",
    "freeAction": "publicity",
    "alienId": "anomalies",
    "parsedEffects": {
      "traceYellow": 1
    },
    "sheet": "aliens/anomalies.webp",
    "row": 1,
    "col": 2,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_15",
    "rawId": "ET.15",
    "nameEn": "Part of Everyday Life",
    "kind": "alien",
    "cost": 1,
    "income": "energy",
    "sector": "blue",
    "freeAction": "credit",
    "alienId": "anomalies",
    "parsedEffects": {
      "draw": 3
    },
    "sheet": "aliens/anomalies.webp",
    "row": 1,
    "col": 3,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_11",
    "rawId": "ET.11",
    "nameEn": "Signs of Life",
    "kind": "alien",
    "cost": 1,
    "income": "card",
    "sector": "blue",
    "freeAction": "publicity",
    "alienId": "anomalies",
    "parsedEffects": {
      "launchProbe": true
    },
    "sheet": "aliens/anomalies.webp",
    "row": 1,
    "col": 4,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_34",
    "rawId": "ET.34",
    "nameEn": "A Message from Afar",
    "kind": "alien",
    "cost": 1,
    "income": "energy",
    "sector": "red",
    "freeAction": "credit",
    "alienId": "centaurians",
    "parsedEffects": {
      "draw": 1,
      "traceRed": 1
    },
    "sheet": "aliens/centaurians.webp",
    "row": 0,
    "col": 0,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_36",
    "rawId": "ET.36",
    "nameEn": "Alien Schematics",
    "kind": "alien",
    "cost": 1,
    "income": "credits",
    "sector": "blue",
    "freeAction": "credit",
    "alienId": "centaurians",
    "parsedEffects": {
      "publicity": 2,
      "traceBlue": 1
    },
    "sheet": "aliens/centaurians.webp",
    "row": 0,
    "col": 1,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_32",
    "rawId": "ET.32",
    "nameEn": "Exocomputers",
    "kind": "alien",
    "cost": 1,
    "income": "credits",
    "sector": "red",
    "freeAction": "credit",
    "alienId": "centaurians",
    "parsedEffects": {
      "data": 2
    },
    "sheet": "aliens/centaurians.webp",
    "row": 0,
    "col": 2,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_38",
    "rawId": "ET.38",
    "nameEn": "Hivemind Concept",
    "kind": "alien",
    "cost": 2,
    "income": "credits",
    "sector": "blue",
    "freeAction": "publicity",
    "alienId": "centaurians",
    "parsedEffects": {
      "rotateSolar": true
    },
    "sheet": "aliens/centaurians.webp",
    "row": 0,
    "col": 3,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_33",
    "rawId": "ET.33",
    "nameEn": "Infocluster",
    "kind": "alien",
    "cost": 1,
    "income": "credits",
    "sector": "yellow",
    "freeAction": "publicity",
    "alienId": "centaurians",
    "parsedEffects": {
      "publicity": 1,
      "credits": 1
    },
    "sheet": "aliens/centaurians.webp",
    "row": 0,
    "col": 4,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_37",
    "rawId": "ET.37",
    "nameEn": "Music of the Spheres",
    "kind": "alien",
    "cost": 2,
    "income": "energy",
    "sector": "black",
    "freeAction": "credit",
    "alienId": "centaurians",
    "parsedEffects": {
      "draw": 1,
      "credits": 1,
      "traceYellow": 1
    },
    "sheet": "aliens/centaurians.webp",
    "row": 1,
    "col": 0,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_35",
    "rawId": "ET.35",
    "nameEn": "Synthesis Instructions",
    "kind": "alien",
    "cost": 1,
    "income": "card",
    "sector": "yellow",
    "freeAction": "publicity",
    "alienId": "centaurians",
    "parsedEffects": {
      "data": 1,
      "traceYellow": 1
    },
    "sheet": "aliens/centaurians.webp",
    "row": 1,
    "col": 1,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_39",
    "rawId": "ET.39",
    "nameEn": "Telescope Blueprints",
    "kind": "alien",
    "cost": 2,
    "income": "credits",
    "sector": "red",
    "freeAction": "credit",
    "alienId": "centaurians",
    "parsedEffects": {
      "rotateSolar": true
    },
    "sheet": "aliens/centaurians.webp",
    "row": 1,
    "col": 2,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_40",
    "rawId": "ET.40",
    "nameEn": "Torrent-chain Signal",
    "kind": "alien",
    "cost": 2,
    "income": "credits",
    "sector": "yellow",
    "freeAction": "publicity",
    "alienId": "centaurians",
    "parsedEffects": {
      "scan": 2
    },
    "sheet": "aliens/centaurians.webp",
    "row": 1,
    "col": 3,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_31",
    "rawId": "ET.31",
    "nameEn": "Vessel Designs",
    "kind": "alien",
    "cost": 1,
    "income": "credits",
    "sector": "blue",
    "freeAction": "credit",
    "alienId": "centaurians",
    "parsedEffects": {
      "launchProbe": true
    },
    "sheet": "aliens/centaurians.webp",
    "row": 1,
    "col": 4,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_7",
    "rawId": "ET.7",
    "nameEn": "Breeding Sample",
    "kind": "alien",
    "cost": 1,
    "income": "energy",
    "sector": "red",
    "freeAction": "publicity",
    "alienId": "mascamites",
    "sheet": "aliens/mascamites.webp",
    "row": 0,
    "col": 0,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_10",
    "rawId": "ET.10",
    "nameEn": "Computer Simulations",
    "kind": "alien",
    "cost": 3,
    "income": "card",
    "sector": "yellow",
    "freeAction": "credit",
    "alienId": "mascamites",
    "parsedEffects": {
      "publicity": 1,
      "rotateSolar": true
    },
    "sheet": "aliens/mascamites.webp",
    "row": 0,
    "col": 1,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_5",
    "rawId": "ET.5",
    "nameEn": "Ecosystem Study",
    "kind": "alien",
    "cost": 1,
    "income": "card",
    "sector": "blue",
    "freeAction": "credit",
    "alienId": "mascamites",
    "sheet": "aliens/mascamites.webp",
    "row": 0,
    "col": 2,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_1",
    "rawId": "ET.1",
    "nameEn": "First Contact",
    "kind": "alien",
    "cost": 1,
    "income": "card",
    "sector": "blue",
    "freeAction": "publicity",
    "alienId": "mascamites",
    "parsedEffects": {
      "move": 1,
      "data": 2
    },
    "sheet": "aliens/mascamites.webp",
    "row": 0,
    "col": 3,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_8",
    "rawId": "ET.8",
    "nameEn": "Hive Sample",
    "kind": "alien",
    "cost": 3,
    "income": "energy",
    "sector": "blue",
    "freeAction": "credit",
    "alienId": "mascamites",
    "parsedEffects": {
      "publicity": 1,
      "rotateSolar": true
    },
    "sheet": "aliens/mascamites.webp",
    "row": 0,
    "col": 4,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_4",
    "rawId": "ET.4",
    "nameEn": "Martian Quarantine Lab",
    "kind": "alien",
    "cost": 1,
    "income": "credits",
    "sector": "red",
    "freeAction": "credit",
    "alienId": "mascamites",
    "parsedEffects": {
      "vp": 2,
      "draw": 1
    },
    "sheet": "aliens/mascamites.webp",
    "row": 1,
    "col": 0,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_3",
    "rawId": "ET.3",
    "nameEn": "Mass Sample Collection",
    "kind": "alien",
    "cost": 1,
    "income": "energy",
    "sector": "yellow",
    "freeAction": "credit",
    "alienId": "mascamites",
    "parsedEffects": {
      "vp": 3,
      "credits": 1
    },
    "sheet": "aliens/mascamites.webp",
    "row": 1,
    "col": 1,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_9",
    "rawId": "ET.9",
    "nameEn": "Orbital Monitoring",
    "kind": "alien",
    "cost": 3,
    "income": "credits",
    "sector": "yellow",
    "freeAction": "credit",
    "alienId": "mascamites",
    "parsedEffects": {
      "publicity": 1,
      "rotateSolar": true
    },
    "sheet": "aliens/mascamites.webp",
    "row": 1,
    "col": 2,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_2",
    "rawId": "ET.2",
    "nameEn": "Rover Exploration",
    "kind": "alien",
    "cost": 2,
    "income": "energy",
    "sector": "black",
    "freeAction": "publicity",
    "alienId": "mascamites",
    "parsedEffects": {
      "vp": 3,
      "data": 3
    },
    "sheet": "aliens/mascamites.webp",
    "row": 1,
    "col": 3,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_6",
    "rawId": "ET.6",
    "nameEn": "The Queen",
    "kind": "alien",
    "cost": 2,
    "income": "credits",
    "sector": "red",
    "freeAction": "credit",
    "alienId": "mascamites",
    "parsedEffects": {
      "vp": 6,
      "publicity": 2
    },
    "sheet": "aliens/mascamites.webp",
    "row": 1,
    "col": 4,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_22",
    "rawId": "ET.22",
    "nameEn": "Altered Trajectory",
    "kind": "alien",
    "cost": 2,
    "income": "energy",
    "sector": "red",
    "freeAction": "credit",
    "alienId": "oumuamua",
    "parsedEffects": {
      "scan": 1,
      "vp": 4
    },
    "sheet": "aliens/oumuamua.webp",
    "row": 0,
    "col": 0,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_29",
    "rawId": "ET.29",
    "nameEn": "Comparative Analysis",
    "kind": "alien",
    "cost": 1,
    "income": "energy",
    "sector": "red",
    "freeAction": "credit",
    "alienId": "oumuamua",
    "parsedEffects": {
      "data": 1,
      "publicity": 1,
      "vp": 3
    },
    "sheet": "aliens/oumuamua.webp",
    "row": 0,
    "col": 1,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_23",
    "rawId": "ET.23",
    "nameEn": "Exofossil Discovery",
    "kind": "alien",
    "cost": 1,
    "income": "energy",
    "sector": "yellow",
    "freeAction": "publicity",
    "alienId": "oumuamua",
    "parsedEffects": {
      "scan": 1,
      "vp": 11
    },
    "sheet": "aliens/oumuamua.webp",
    "row": 0,
    "col": 2,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_30",
    "rawId": "ET.30",
    "nameEn": "Excavation Rover",
    "kind": "alien",
    "cost": 1,
    "income": "card",
    "sector": "black",
    "freeAction": "credit",
    "alienId": "oumuamua",
    "sheet": "aliens/oumuamua.webp",
    "row": 0,
    "col": 3,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_28",
    "rawId": "ET.28",
    "nameEn": "Exofossil Samples",
    "kind": "alien",
    "cost": 2,
    "income": "card",
    "sector": "blue",
    "freeAction": "credit",
    "alienId": "oumuamua",
    "parsedEffects": {
      "rotateSolar": true
    },
    "sheet": "aliens/oumuamua.webp",
    "row": 0,
    "col": 4,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_27",
    "rawId": "ET.27",
    "nameEn": "Perfect Timing",
    "kind": "alien",
    "cost": 2,
    "income": "credits",
    "sector": "yellow",
    "freeAction": "credit",
    "alienId": "oumuamua",
    "parsedEffects": {
      "move": 4
    },
    "sheet": "aliens/oumuamua.webp",
    "row": 1,
    "col": 0,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_25",
    "rawId": "ET.25",
    "nameEn": "Probe Customisation",
    "kind": "alien",
    "cost": 1,
    "income": "credits",
    "sector": "blue",
    "freeAction": "credit",
    "alienId": "oumuamua",
    "sheet": "aliens/oumuamua.webp",
    "row": 1,
    "col": 1,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_26",
    "rawId": "ET.26",
    "nameEn": "Race Against Time",
    "kind": "alien",
    "cost": 1,
    "income": "energy",
    "sector": "red",
    "freeAction": "publicity",
    "alienId": "oumuamua",
    "parsedEffects": {
      "launchProbe": true
    },
    "sheet": "aliens/oumuamua.webp",
    "row": 1,
    "col": 2,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_24",
    "rawId": "ET.24",
    "nameEn": "Terrain Mapping",
    "kind": "alien",
    "cost": 3,
    "income": "credits",
    "sector": "yellow",
    "freeAction": "credit",
    "alienId": "oumuamua",
    "parsedEffects": {
      "scan": 3
    },
    "sheet": "aliens/oumuamua.webp",
    "row": 1,
    "col": 3,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_21",
    "rawId": "ET.21",
    "nameEn": "Visitor in the Sky",
    "kind": "alien",
    "cost": 2,
    "income": "card",
    "sector": "blue",
    "freeAction": "publicity",
    "alienId": "oumuamua",
    "parsedEffects": {
      "scan": 1,
      "data": 1
    },
    "sheet": "aliens/oumuamua.webp",
    "row": 1,
    "col": 4,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "a_ET_52",
    "rawId": "ET.52",
    "nameEn": "Automated Lab",
    "kind": "alien",
    "cost": 0,
    "income": "credits",
    "sector": "blue",
    "freeAction": "move",
    "alienId": "exertians",
    "sheet": "aliens/exertians.webp",
    "row": 0,
    "col": 0,
    "cols": 5,
    "rows": 3
  },
  {
    "id": "a_ET_50",
    "rawId": "ET.50",
    "nameEn": "Casette Deployment",
    "kind": "alien",
    "cost": 0,
    "income": "credits",
    "sector": "blue",
    "freeAction": "move",
    "alienId": "exertians",
    "sheet": "aliens/exertians.webp",
    "row": 0,
    "col": 1,
    "cols": 5,
    "rows": 3
  },
  {
    "id": "a_ET_45",
    "rawId": "ET.45",
    "nameEn": "Core-breach Exoplanet",
    "kind": "alien",
    "cost": 0,
    "income": "credits",
    "sector": "blue",
    "freeAction": "move",
    "alienId": "exertians",
    "sheet": "aliens/exertians.webp",
    "row": 0,
    "col": 2,
    "cols": 5,
    "rows": 3
  },
  {
    "id": "a_ET_42",
    "rawId": "ET.42",
    "nameEn": "Deflector",
    "kind": "alien",
    "cost": 0,
    "income": "credits",
    "sector": "blue",
    "freeAction": "move",
    "alienId": "exertians",
    "sheet": "aliens/exertians.webp",
    "row": 0,
    "col": 3,
    "cols": 5,
    "rows": 3
  },
  {
    "id": "a_ET_43",
    "rawId": "ET.43",
    "nameEn": "Expender Core",
    "kind": "alien",
    "cost": 0,
    "income": "credits",
    "sector": "blue",
    "freeAction": "move",
    "alienId": "exertians",
    "sheet": "aliens/exertians.webp",
    "row": 0,
    "col": 4,
    "cols": 5,
    "rows": 3
  },
  {
    "id": "a_ET_51",
    "rawId": "ET.51",
    "nameEn": "Extractor",
    "kind": "alien",
    "cost": 0,
    "income": "credits",
    "sector": "blue",
    "freeAction": "move",
    "alienId": "exertians",
    "sheet": "aliens/exertians.webp",
    "row": 1,
    "col": 0,
    "cols": 5,
    "rows": 3
  },
  {
    "id": "a_ET_47",
    "rawId": "ET.47",
    "nameEn": "Fission-sun Exoplanet",
    "kind": "alien",
    "cost": 0,
    "income": "credits",
    "sector": "blue",
    "freeAction": "move",
    "alienId": "exertians",
    "sheet": "aliens/exertians.webp",
    "row": 1,
    "col": 1,
    "cols": 5,
    "rows": 3
  },
  {
    "id": "a_ET_49",
    "rawId": "ET.49",
    "nameEn": "Generative Infrastructure",
    "kind": "alien",
    "cost": 0,
    "income": "credits",
    "sector": "blue",
    "freeAction": "move",
    "alienId": "exertians",
    "sheet": "aliens/exertians.webp",
    "row": 1,
    "col": 2,
    "cols": 5,
    "rows": 3
  },
  {
    "id": "a_ET_54",
    "rawId": "ET.54",
    "nameEn": "Nanowielder Node",
    "kind": "alien",
    "cost": 0,
    "income": "credits",
    "sector": "blue",
    "freeAction": "move",
    "alienId": "exertians",
    "sheet": "aliens/exertians.webp",
    "row": 1,
    "col": 3,
    "cols": 5,
    "rows": 3
  },
  {
    "id": "a_ET_53",
    "rawId": "ET.53",
    "nameEn": "Neuralab",
    "kind": "alien",
    "cost": 0,
    "income": "credits",
    "sector": "blue",
    "freeAction": "move",
    "alienId": "exertians",
    "sheet": "aliens/exertians.webp",
    "row": 1,
    "col": 4,
    "cols": 5,
    "rows": 3
  },
  {
    "id": "a_ET_48",
    "rawId": "ET.48",
    "nameEn": "Oscillating Probes",
    "kind": "alien",
    "cost": 0,
    "income": "credits",
    "sector": "blue",
    "freeAction": "move",
    "alienId": "exertians",
    "sheet": "aliens/exertians.webp",
    "row": 2,
    "col": 0,
    "cols": 5,
    "rows": 3
  },
  {
    "id": "a_ET_44",
    "rawId": "ET.44",
    "nameEn": "pierced Exoplanet",
    "kind": "alien",
    "cost": 0,
    "income": "credits",
    "sector": "blue",
    "freeAction": "move",
    "alienId": "exertians",
    "sheet": "aliens/exertians.webp",
    "row": 2,
    "col": 1,
    "cols": 5,
    "rows": 3
  },
  {
    "id": "a_ET_41",
    "rawId": "ET.41",
    "nameEn": "Razor-edge Shuttle",
    "kind": "alien",
    "cost": 0,
    "income": "credits",
    "sector": "blue",
    "freeAction": "move",
    "alienId": "exertians",
    "sheet": "aliens/exertians.webp",
    "row": 2,
    "col": 2,
    "cols": 5,
    "rows": 3
  },
  {
    "id": "a_ET_55",
    "rawId": "ET.55",
    "nameEn": "Stratoelevator",
    "kind": "alien",
    "cost": 0,
    "income": "credits",
    "sector": "blue",
    "freeAction": "move",
    "alienId": "exertians",
    "sheet": "aliens/exertians.webp",
    "row": 2,
    "col": 3,
    "cols": 5,
    "rows": 3
  },
  {
    "id": "a_ET_46",
    "rawId": "ET.46",
    "nameEn": "Vortex Exoplanet",
    "kind": "alien",
    "cost": 0,
    "income": "credits",
    "sector": "blue",
    "freeAction": "move",
    "alienId": "exertians",
    "sheet": "aliens/exertians.webp",
    "row": 2,
    "col": 4,
    "cols": 5,
    "rows": 3
  },
  {
    "id": "asa_ET_1",
    "rawId": "ET.1",
    "nameEn": "Glyphid Cipher (ET.1)",
    "kind": "alien",
    "cost": 1,
    "income": "card",
    "sector": "black",
    "freeAction": "publicity",
    "alienId": "glyphids",
    "sheet": "aliens/glyphids.webp",
    "row": 0,
    "col": 0,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "asa_ET_2",
    "rawId": "ET.2",
    "nameEn": "Glyphid Cipher (ET.2)",
    "kind": "alien",
    "cost": 1,
    "income": "energy",
    "sector": "blue",
    "freeAction": "publicity",
    "alienId": "glyphids",
    "sheet": "aliens/glyphids.webp",
    "row": 0,
    "col": 1,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "asa_ET_3",
    "rawId": "ET.3",
    "nameEn": "Glyphid Cipher (ET.3)",
    "kind": "alien",
    "cost": 0,
    "income": "credits",
    "sector": "yellow",
    "freeAction": "data",
    "alienId": "glyphids",
    "sheet": "aliens/glyphids.webp",
    "row": 0,
    "col": 2,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "asa_ET_4",
    "rawId": "ET.4",
    "nameEn": "Glyphid Cipher (ET.4)",
    "kind": "alien",
    "cost": 0,
    "income": "card",
    "sector": "red",
    "freeAction": "data",
    "alienId": "glyphids",
    "sheet": "aliens/glyphids.webp",
    "row": 0,
    "col": 3,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "asa_ET_5",
    "rawId": "ET.5",
    "nameEn": "Glyphid Cipher (ET.5)",
    "kind": "alien",
    "cost": 1,
    "income": "energy",
    "sector": "yellow",
    "freeAction": "data",
    "alienId": "glyphids",
    "parsedEffects": {
      "scan": 1
    },
    "sheet": "aliens/glyphids.webp",
    "row": 0,
    "col": 4,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "asa_ET_6",
    "rawId": "ET.6",
    "nameEn": "Glyphid Cipher (ET.6)",
    "kind": "alien",
    "cost": 1,
    "income": "credits",
    "sector": "red",
    "freeAction": "data",
    "alienId": "glyphids",
    "parsedEffects": {
      "publicity": 1,
      "data": 1
    },
    "sheet": "aliens/glyphids.webp",
    "row": 1,
    "col": 0,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "asa_ET_7",
    "rawId": "ET.7",
    "nameEn": "Glyphid Cipher (ET.7)",
    "kind": "alien",
    "cost": 1,
    "income": "card",
    "sector": "red",
    "freeAction": "data",
    "alienId": "glyphids",
    "parsedEffects": {
      "draw": 1
    },
    "sheet": "aliens/glyphids.webp",
    "row": 1,
    "col": 1,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "asa_ET_8",
    "rawId": "ET.8",
    "nameEn": "Glyphid Cipher (ET.8)",
    "kind": "alien",
    "cost": 1,
    "income": "energy",
    "sector": "blue",
    "freeAction": "publicity",
    "alienId": "glyphids",
    "sheet": "aliens/glyphids.webp",
    "row": 1,
    "col": 2,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "asa_ET_9",
    "rawId": "ET.9",
    "nameEn": "Glyphid Cipher (ET.9)",
    "kind": "alien",
    "cost": 1,
    "income": "credits",
    "sector": "yellow",
    "freeAction": "data",
    "alienId": "glyphids",
    "sheet": "aliens/glyphids.webp",
    "row": 1,
    "col": 3,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "asa_ET_10",
    "rawId": "ET.10",
    "nameEn": "Glyphid Cipher (ET.10)",
    "kind": "alien",
    "cost": 2,
    "income": "card",
    "sector": "blue",
    "freeAction": "publicity",
    "alienId": "glyphids",
    "parsedEffects": {
      "launchProbe": true
    },
    "sheet": "aliens/glyphids.webp",
    "row": 1,
    "col": 4,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "asa_ET_11",
    "rawId": "ET.11",
    "nameEn": "Biosignature Screening",
    "kind": "alien",
    "cost": 1,
    "income": "energy",
    "sector": "red",
    "freeAction": "credit",
    "alienId": "amoeba",
    "parsedEffects": {
      "draw": 1,
      "traceRed": 1
    },
    "sheet": "aliens/amoeba.webp",
    "row": 0,
    "col": 0,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "asa_ET_12",
    "rawId": "ET.12",
    "nameEn": "Physical Characterization",
    "kind": "alien",
    "cost": 1,
    "income": "card",
    "sector": "yellow",
    "freeAction": "credit",
    "alienId": "amoeba",
    "parsedEffects": {
      "draw": 1,
      "traceYellow": 1
    },
    "sheet": "aliens/amoeba.webp",
    "row": 0,
    "col": 1,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "asa_ET_13",
    "rawId": "ET.13",
    "nameEn": "Genome Characterization",
    "kind": "alien",
    "cost": 1,
    "income": "credits",
    "sector": "blue",
    "freeAction": "credit",
    "alienId": "amoeba",
    "parsedEffects": {
      "draw": 1,
      "traceBlue": 1
    },
    "sheet": "aliens/amoeba.webp",
    "row": 0,
    "col": 2,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "asa_ET_14",
    "rawId": "ET.14",
    "nameEn": "Breakthrough Theory",
    "kind": "alien",
    "cost": 1,
    "income": "card",
    "sector": "red",
    "freeAction": "credit",
    "alienId": "amoeba",
    "parsedEffects": {
      "publicity": 3
    },
    "sheet": "aliens/amoeba.webp",
    "row": 0,
    "col": 3,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "asa_ET_15",
    "rawId": "ET.15",
    "nameEn": "Low-gravity Research",
    "kind": "alien",
    "cost": 2,
    "income": "energy",
    "sector": "yellow",
    "freeAction": "publicity",
    "alienId": "amoeba",
    "parsedEffects": {
      "launchProbe": true,
      "traceYellow": 1,
      "data": 2
    },
    "sheet": "aliens/amoeba.webp",
    "row": 0,
    "col": 4,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "asa_ET_16",
    "rawId": "ET.16",
    "nameEn": "Automated Analysis",
    "kind": "alien",
    "cost": 2,
    "income": "card",
    "sector": "blue",
    "freeAction": "publicity",
    "alienId": "amoeba",
    "parsedEffects": {
      "data": 5,
      "traceBlue": 1
    },
    "sheet": "aliens/amoeba.webp",
    "row": 1,
    "col": 0,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "asa_ET_17",
    "rawId": "ET.17",
    "nameEn": "Safety Protocols",
    "kind": "alien",
    "cost": 1,
    "income": "credits",
    "sector": "red",
    "freeAction": "credit",
    "alienId": "amoeba",
    "parsedEffects": {
      "publicity": 1,
      "traceYellow": 1,
      "traceRed": 1,
      "traceBlue": 1
    },
    "sheet": "aliens/amoeba.webp",
    "row": 1,
    "col": 1,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "asa_ET_18",
    "rawId": "ET.18",
    "nameEn": "Scientific Papers",
    "kind": "alien",
    "cost": 1,
    "income": "credits",
    "sector": "blue",
    "freeAction": "credit",
    "alienId": "amoeba",
    "parsedEffects": {
      "draw": 2,
      "publicity": 2
    },
    "sheet": "aliens/amoeba.webp",
    "row": 1,
    "col": 2,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "asa_ET_19",
    "rawId": "ET.19",
    "nameEn": "Extreme Conditions Testing",
    "kind": "alien",
    "cost": 0,
    "income": "energy",
    "sector": "black",
    "freeAction": "publicity",
    "alienId": "amoeba",
    "sheet": "aliens/amoeba.webp",
    "row": 1,
    "col": 3,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "asa_ET_20",
    "rawId": "ET.20",
    "nameEn": "Place of Origin",
    "kind": "alien",
    "cost": 1,
    "income": "energy",
    "sector": "yellow",
    "freeAction": "credit",
    "alienId": "amoeba",
    "parsedEffects": {
      "scan": 1,
      "publicity": 1,
      "traceRed": 1
    },
    "sheet": "aliens/amoeba.webp",
    "row": 1,
    "col": 4,
    "cols": 5,
    "rows": 2
  },
  {
    "id": "sa_1",
    "rawId": "1",
    "nameEn": "Reusable Lander",
    "kind": "space_agency",
    "cost": 1,
    "income": "credits",
    "sector": "red",
    "freeAction": "publicity",
    "imagePath": "cards/space-agency/1.webp"
  },
  {
    "id": "sa_2",
    "rawId": "2",
    "nameEn": "Tracking and Data Relay Satellite",
    "kind": "space_agency",
    "cost": 1,
    "income": "card",
    "sector": "red",
    "freeAction": "data",
    "imagePath": "cards/space-agency/2.webp"
  },
  {
    "id": "sa_3",
    "rawId": "3",
    "nameEn": "NASA Deep Space Network",
    "kind": "space_agency",
    "cost": 2,
    "income": "energy",
    "sector": "black",
    "freeAction": "publicity",
    "parsedEffects": {
      "scan": 3
    },
    "imagePath": "cards/space-agency/3.webp"
  },
  {
    "id": "sa_4",
    "rawId": "4",
    "nameEn": "Breakthrough Message",
    "kind": "space_agency",
    "cost": 1,
    "income": "credits",
    "sector": "black",
    "freeAction": "publicity",
    "parsedEffects": {
      "scan": 1,
      "move": 1
    },
    "imagePath": "cards/space-agency/4.webp"
  },
  {
    "id": "sa_5",
    "rawId": "5",
    "nameEn": "Servicing Mission",
    "kind": "space_agency",
    "cost": 1,
    "income": "credits",
    "sector": "blue",
    "freeAction": "publicity",
    "parsedEffects": {
      "data": 1,
      "move": 1
    },
    "imagePath": "cards/space-agency/5.webp"
  },
  {
    "id": "sa_6",
    "rawId": "6",
    "nameEn": "Live Landing Broadcast",
    "kind": "space_agency",
    "cost": 2,
    "income": "card",
    "sector": "blue",
    "freeAction": "publicity",
    "parsedEffects": {
      "move": 1
    },
    "imagePath": "cards/space-agency/6.webp"
  },
  {
    "id": "sa_7",
    "rawId": "7",
    "nameEn": "Twin Probes",
    "kind": "space_agency",
    "cost": 3,
    "income": "energy",
    "sector": "red",
    "freeAction": "publicity",
    "parsedEffects": {
      "rotateSolar": true,
      "credits": 2
    },
    "imagePath": "cards/space-agency/7.webp"
  },
  {
    "id": "sa_8",
    "rawId": "8",
    "nameEn": "Quantum Data Storage",
    "kind": "space_agency",
    "cost": 3,
    "income": "energy",
    "sector": "yellow",
    "freeAction": "publicity",
    "parsedEffects": {
      "rotateSolar": true
    },
    "imagePath": "cards/space-agency/8.webp"
  },
  {
    "id": "sa_9",
    "rawId": "9",
    "nameEn": "Lunar Crater Radio Telescope",
    "kind": "space_agency",
    "cost": 3,
    "income": "card",
    "sector": "blue",
    "freeAction": "data",
    "parsedEffects": {
      "rotateSolar": true,
      "publicity": 3
    },
    "imagePath": "cards/space-agency/9.webp"
  },
  {
    "id": "sa_10",
    "rawId": "10",
    "nameEn": "First Human in Space",
    "kind": "space_agency",
    "cost": 4,
    "income": "energy",
    "sector": "red",
    "freeAction": "move",
    "parsedEffects": {
      "publicity": 10
    },
    "imagePath": "cards/space-agency/10.webp"
  },
  {
    "id": "sa_11",
    "rawId": "11",
    "nameEn": "Psyche Probe",
    "kind": "space_agency",
    "cost": 3,
    "income": "card",
    "sector": "red",
    "freeAction": "data",
    "parsedEffects": {
      "launchProbe": true,
      "publicity": 1,
      "vp": 3,
      "energy": 2
    },
    "imagePath": "cards/space-agency/11.webp"
  },
  {
    "id": "sa_12",
    "rawId": "12",
    "nameEn": "Two-planet Flyby Maneuver",
    "kind": "space_agency",
    "cost": 1,
    "income": "credits",
    "sector": "yellow",
    "freeAction": "data",
    "parsedEffects": {
      "move": 2
    },
    "imagePath": "cards/space-agency/12.webp"
  },
  {
    "id": "sa_13",
    "rawId": "13",
    "nameEn": "James Clerk Maxwell Telescope",
    "kind": "space_agency",
    "cost": 2,
    "income": "card",
    "sector": "yellow",
    "freeAction": "move",
    "parsedEffects": {
      "scan": 1
    },
    "imagePath": "cards/space-agency/13.webp"
  },
  {
    "id": "sa_14",
    "rawId": "14",
    "nameEn": "Reusable Rocket",
    "kind": "space_agency",
    "cost": 2,
    "income": "energy",
    "sector": "blue",
    "freeAction": "data",
    "parsedEffects": {
      "launchProbe": true,
      "publicity": 1
    },
    "imagePath": "cards/space-agency/14.webp"
  },
  {
    "id": "sa_15",
    "rawId": "15",
    "nameEn": "Iterative Engineering",
    "kind": "space_agency",
    "cost": 3,
    "income": "credits",
    "sector": "blue",
    "freeAction": "data",
    "parsedEffects": {
      "rotateSolar": true
    },
    "imagePath": "cards/space-agency/15.webp"
  },
  {
    "id": "sa_16",
    "rawId": "16",
    "nameEn": "Astronaut Training Experience",
    "kind": "space_agency",
    "cost": 2,
    "income": "credits",
    "sector": "blue",
    "freeAction": "move",
    "parsedEffects": {
      "publicity": 5,
      "vp": 2
    },
    "imagePath": "cards/space-agency/16.webp"
  },
  {
    "id": "sa_17",
    "rawId": "17",
    "nameEn": "Paid Media Coverage",
    "kind": "space_agency",
    "cost": 0,
    "income": "credits",
    "sector": "yellow",
    "freeAction": "data",
    "imagePath": "cards/space-agency/17.webp"
  },
  {
    "id": "sa_18",
    "rawId": "18",
    "nameEn": "Contracted Research",
    "kind": "space_agency",
    "cost": 2,
    "income": "credits",
    "sector": "red",
    "freeAction": "data",
    "parsedEffects": {
      "rotateSolar": true
    },
    "imagePath": "cards/space-agency/18.webp"
  },
  {
    "id": "sa_19",
    "rawId": "19",
    "nameEn": "New Assignment",
    "kind": "space_agency",
    "cost": 2,
    "income": "energy",
    "sector": "yellow",
    "freeAction": "publicity",
    "imagePath": "cards/space-agency/19.webp"
  },
  {
    "id": "sa_20",
    "rawId": "20",
    "nameEn": "Well Executed Project",
    "kind": "space_agency",
    "cost": 1,
    "income": "card",
    "sector": "red",
    "freeAction": "move",
    "parsedEffects": {
      "publicity": 1
    },
    "imagePath": "cards/space-agency/20.webp"
  },
  {
    "id": "sa_21",
    "rawId": "21",
    "nameEn": "Orbital Refueling",
    "kind": "space_agency",
    "cost": 0,
    "income": "card",
    "sector": "blue",
    "freeAction": "data",
    "parsedEffects": {
      "energy": 2
    },
    "imagePath": "cards/space-agency/21.webp"
  },
  {
    "id": "sa_22",
    "rawId": "22",
    "nameEn": "TESS Satellite",
    "kind": "space_agency",
    "cost": 0,
    "income": "credits",
    "sector": "yellow",
    "freeAction": "publicity",
    "parsedEffects": {
      "scan": 2
    },
    "imagePath": "cards/space-agency/22.webp"
  },
  {
    "id": "sa_23",
    "rawId": "23",
    "nameEn": "Neutral Buoyancy Training",
    "kind": "space_agency",
    "cost": 1,
    "income": "energy",
    "sector": "yellow",
    "freeAction": "move",
    "parsedEffects": {
      "publicity": 1,
      "draw": 1,
      "vp": 3
    },
    "imagePath": "cards/space-agency/23.webp"
  },
  {
    "id": "sa_24",
    "rawId": "24",
    "nameEn": "Space Elevator",
    "kind": "space_agency",
    "cost": 2,
    "income": "card",
    "sector": "yellow",
    "freeAction": "publicity",
    "parsedEffects": {
      "launchProbe": true
    },
    "imagePath": "cards/space-agency/24.webp"
  },
  {
    "id": "sa_25",
    "rawId": "25",
    "nameEn": "LIGO",
    "kind": "space_agency",
    "cost": 1,
    "income": "energy",
    "sector": "red",
    "freeAction": "publicity",
    "parsedEffects": {
      "scan": 2
    },
    "imagePath": "cards/space-agency/25.webp"
  },
  {
    "id": "sa_26",
    "rawId": "26",
    "nameEn": "New AI Models",
    "kind": "space_agency",
    "cost": 0,
    "income": "credits",
    "sector": "blue",
    "freeAction": "publicity",
    "parsedEffects": {
      "data": 2
    },
    "imagePath": "cards/space-agency/26.webp"
  },
  {
    "id": "sa_27",
    "rawId": "27",
    "nameEn": "Better Solar Panels",
    "kind": "space_agency",
    "cost": 0,
    "income": "card",
    "sector": "red",
    "freeAction": "publicity",
    "imagePath": "cards/space-agency/27.webp"
  },
  {
    "id": "sa_28",
    "rawId": "28",
    "nameEn": "Restructuring",
    "kind": "space_agency",
    "cost": 1,
    "income": "credits",
    "sector": "red",
    "freeAction": "data",
    "parsedEffects": {
      "publicity": 2,
      "draw": 1
    },
    "imagePath": "cards/space-agency/28.webp"
  },
  {
    "id": "sa_29",
    "rawId": "29",
    "nameEn": "Abandoned Mission",
    "kind": "space_agency",
    "cost": 1,
    "income": "energy",
    "sector": "blue",
    "freeAction": "move",
    "imagePath": "cards/space-agency/29.webp"
  },
  {
    "id": "sa_30",
    "rawId": "30",
    "nameEn": "Akatsuku Orbiter",
    "kind": "space_agency",
    "cost": 2,
    "income": "energy",
    "sector": "blue",
    "freeAction": "move",
    "parsedEffects": {
      "publicity": 1
    },
    "imagePath": "cards/space-agency/30.webp"
  },
  {
    "id": "sa_31",
    "rawId": "31",
    "nameEn": "Ingenuity Helicopter",
    "kind": "space_agency",
    "cost": 1,
    "income": "credits",
    "sector": "yellow",
    "freeAction": "publicity",
    "imagePath": "cards/space-agency/31.webp"
  },
  {
    "id": "sa_32",
    "rawId": "32",
    "nameEn": "MUREP Idea Competition",
    "kind": "space_agency",
    "cost": 1,
    "income": "credits",
    "sector": "red",
    "freeAction": "data",
    "parsedEffects": {
      "publicity": 1,
      "draw": 2
    },
    "imagePath": "cards/space-agency/32.webp"
  },
  {
    "id": "sa_33",
    "rawId": "33",
    "nameEn": "Delayed Launch",
    "kind": "space_agency",
    "cost": 1,
    "income": "energy",
    "sector": "blue",
    "freeAction": "move",
    "parsedEffects": {
      "publicity": 1,
      "launchProbe": true
    },
    "imagePath": "cards/space-agency/33.webp"
  },
  {
    "id": "sa_34",
    "rawId": "34",
    "nameEn": "Private Sector Investment",
    "kind": "space_agency",
    "cost": 2,
    "income": "energy",
    "sector": "red",
    "freeAction": "data",
    "imagePath": "cards/space-agency/34.webp"
  },
  {
    "id": "sa_35",
    "rawId": "35",
    "nameEn": "NASA Exoplanet Archive",
    "kind": "space_agency",
    "cost": 1,
    "income": "card",
    "sector": "yellow",
    "freeAction": "publicity",
    "parsedEffects": {
      "scan": 1,
      "energy": 1
    },
    "imagePath": "cards/space-agency/35.webp"
  },
  {
    "id": "sa_36",
    "rawId": "36",
    "nameEn": "Big Ear Radio Telescope",
    "kind": "space_agency",
    "cost": 2,
    "income": "card",
    "sector": "black",
    "freeAction": "move",
    "parsedEffects": {
      "scan": 3
    },
    "imagePath": "cards/space-agency/36.webp"
  },
  {
    "id": "sa_37",
    "rawId": "37",
    "nameEn": "Pandora Satellite",
    "kind": "space_agency",
    "cost": 0,
    "income": "card",
    "sector": "yellow",
    "freeAction": "publicity",
    "parsedEffects": {
      "scan": 1
    },
    "imagePath": "cards/space-agency/37.webp"
  },
  {
    "id": "sa_38",
    "rawId": "38",
    "nameEn": "Space Rendezvous",
    "kind": "space_agency",
    "cost": 1,
    "income": "energy",
    "sector": "yellow",
    "freeAction": "data",
    "parsedEffects": {
      "publicity": 1,
      "move": 1
    },
    "imagePath": "cards/space-agency/38.webp"
  },
  {
    "id": "sa_39",
    "rawId": "39",
    "nameEn": "Grand Tour Program",
    "kind": "space_agency",
    "cost": 2,
    "income": "credits",
    "sector": "red",
    "freeAction": "publicity",
    "parsedEffects": {
      "move": 2
    },
    "imagePath": "cards/space-agency/39.webp"
  },
  {
    "id": "sa_40",
    "rawId": "40",
    "nameEn": "Hall-effect Thruster",
    "kind": "space_agency",
    "cost": 2,
    "income": "credits",
    "sector": "blue",
    "freeAction": "data",
    "parsedEffects": {
      "move": 5
    },
    "imagePath": "cards/space-agency/40.webp"
  },
  {
    "id": "sa_41",
    "rawId": "41",
    "nameEn": "Exoplanet Survey",
    "kind": "space_agency",
    "cost": 2,
    "income": "energy",
    "sector": "blue",
    "freeAction": "move",
    "parsedEffects": {
      "scan": 1,
      "publicity": 1,
      "draw": 1,
      "vp": 4
    },
    "imagePath": "cards/space-agency/41.webp"
  },
  {
    "id": "sa_42",
    "rawId": "42",
    "nameEn": "LOFAR Array",
    "kind": "space_agency",
    "cost": 2,
    "income": "card",
    "sector": "yellow",
    "freeAction": "publicity",
    "parsedEffects": {
      "scan": 1,
      "vp": 8
    },
    "imagePath": "cards/space-agency/42.webp"
  }
];
