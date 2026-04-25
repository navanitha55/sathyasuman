export interface PlotData {
  id: string;
  plotNo: string;
  length: number;
  breadth: number;
  area: number;
  facing: string;
  status: "available" | "booked" | "registered" | "reserved" | "hold";
  pricePerSqft: number;
  totalAmount: number;
  corner?: boolean;
  roadFacing?: boolean;
}

// Exact data from PLOTZA PHASE 1 brochure
const plotDetails: { id: number; length: number; breadth: number; area: number; facing: string }[] = [
  { id: 1, length: 26, breadth: 30, area: 789, facing: "S" },
  { id: 2, length: 31, breadth: 30, area: 925, facing: "SE" },
  { id: 3, length: 30, breadth: 30, area: 900, facing: "E" },
  { id: 4, length: 27, breadth: 30, area: 812, facing: "E" },
  { id: 5, length: 24, breadth: 30, area: 725, facing: "E" },
  { id: 6, length: 21, breadth: 30, area: 638, facing: "E" },
  { id: 7, length: 18, breadth: 30, area: 550, facing: "E" },
  { id: 8, length: 15, breadth: 30, area: 454, facing: "E" },
  { id: 9, length: 35, breadth: 30, area: 1042, facing: "NE" },
  { id: 10, length: 31, breadth: 30, area: 930, facing: "N" },
  { id: 11, length: 31, breadth: 30, area: 930, facing: "N" },
  { id: 12, length: 31, breadth: 30, area: 930, facing: "N" },
  { id: 13, length: 31, breadth: 30, area: 930, facing: "N" },
  { id: 14, length: 31, breadth: 30, area: 930, facing: "N" },
  { id: 15, length: 31, breadth: 30, area: 930, facing: "N" },
  { id: 16, length: 40, breadth: 30, area: 1194, facing: "S" },
  { id: 17, length: 21, breadth: 30, area: 637, facing: "S" },
  { id: 18, length: 33, breadth: 30, area: 976, facing: "S" },
  { id: 19, length: 33, breadth: 30, area: 976, facing: "S" },
  { id: 20, length: 33, breadth: 30, area: 976, facing: "S" },
  { id: 21, length: 33, breadth: 30, area: 976, facing: "S" },
  { id: 22, length: 33, breadth: 30, area: 976, facing: "S" },
  { id: 23, length: 61, breadth: 30, area: 1832, facing: "SE" },
  { id: 24, length: 25, breadth: 30, area: 736, facing: "NE" },
  { id: 25, length: 25, breadth: 30, area: 748, facing: "N" },
  { id: 26, length: 25, breadth: 30, area: 748, facing: "N" },
  { id: 27, length: 25, breadth: 30, area: 748, facing: "N" },
  { id: 28, length: 25, breadth: 30, area: 748, facing: "N" },
  { id: 29, length: 25, breadth: 30, area: 748, facing: "N" },
  { id: 30, length: 25, breadth: 30, area: 748, facing: "N" },
  { id: 31, length: 25, breadth: 30, area: 748, facing: "N" },
  { id: 32, length: 25, breadth: 30, area: 748, facing: "N" },
  { id: 33, length: 17, breadth: 30, area: 509, facing: "N" },
  { id: 34, length: 16, breadth: 30, area: 478, facing: "N" },
  { id: 35, length: 30, breadth: 30, area: 895, facing: "S" },
  { id: 36, length: 31, breadth: 30, area: 930, facing: "S" },
  { id: 37, length: 31, breadth: 30, area: 930, facing: "S" },
  { id: 38, length: 31, breadth: 30, area: 930, facing: "S" },
  { id: 39, length: 31, breadth: 30, area: 930, facing: "S" },
  { id: 40, length: 31, breadth: 30, area: 930, facing: "S" },
  { id: 41, length: 31, breadth: 30, area: 930, facing: "S" },
  { id: 42, length: 51, breadth: 30, area: 1525, facing: "SE" },
  { id: 43, length: 28, breadth: 30, area: 831, facing: "NE" },
  { id: 44, length: 25, breadth: 30, area: 748, facing: "N" },
  { id: 45, length: 25, breadth: 30, area: 748, facing: "N" },
  { id: 46, length: 25, breadth: 30, area: 748, facing: "N" },
  { id: 47, length: 25, breadth: 30, area: 748, facing: "N" },
  { id: 48, length: 25, breadth: 30, area: 748, facing: "N" },
  { id: 49, length: 25, breadth: 30, area: 748, facing: "N" },
  { id: 50, length: 25, breadth: 30, area: 748, facing: "N" },
  { id: 51, length: 25, breadth: 30, area: 748, facing: "N" },
  { id: 52, length: 24, breadth: 30, area: 717, facing: "N" },
  { id: 53, length: 33, breadth: 30, area: 987, facing: "S" },
  { id: 54, length: 31, breadth: 30, area: 930, facing: "S" },
  { id: 55, length: 31, breadth: 30, area: 930, facing: "S" },
  { id: 56, length: 31, breadth: 30, area: 930, facing: "S" },
  { id: 57, length: 31, breadth: 30, area: 930, facing: "S" },
  { id: 58, length: 31, breadth: 30, area: 930, facing: "S" },
  { id: 59, length: 31, breadth: 30, area: 930, facing: "S" },
  { id: 60, length: 43, breadth: 30, area: 1279, facing: "SE" },
  { id: 61, length: 70, breadth: 30, area: 2093, facing: "S" },
  { id: 62, length: 45, breadth: 30, area: 1342, facing: "S" },
  { id: 63, length: 44, breadth: 30, area: 1317, facing: "S" },
  { id: 64, length: 43, breadth: 30, area: 1286, facing: "S" },
  { id: 65, length: 42, breadth: 30, area: 1252, facing: "S" },
  { id: 66, length: 41, breadth: 30, area: 1217, facing: "S" },
  { id: 67, length: 39, breadth: 30, area: 1183, facing: "S" },
  { id: 68, length: 39, breadth: 30, area: 1156, facing: "S" },
  { id: 69, length: 38, breadth: 30, area: 1146, facing: "S" },
  { id: 70, length: 38, breadth: 30, area: 1136, facing: "S" },
  { id: 71, length: 38, breadth: 30, area: 1127, facing: "S" },
  { id: 72, length: 37, breadth: 30, area: 1106, facing: "SE" },
  { id: 73, length: 38, breadth: 30, area: 1148, facing: "SW" },
  { id: 74, length: 36, breadth: 30, area: 1087, facing: "S" },
  { id: 75, length: 36, breadth: 30, area: 1078, facing: "S" },
  { id: 76, length: 60, breadth: 30, area: 1790, facing: "S" },
  { id: 77, length: 35, breadth: 30, area: 1043, facing: "N" },
  { id: 78, length: 33, breadth: 30, area: 977, facing: "N" },
  { id: 79, length: 33, breadth: 30, area: 998, facing: "N" },
  { id: 80, length: 29, breadth: 30, area: 869, facing: "NW" },
  { id: 81, length: 29, breadth: 30, area: 861, facing: "W" },
  { id: 82, length: 31, breadth: 30, area: 939, facing: "E" },
  { id: 83, length: 30, breadth: 30, area: 896, facing: "NE" },
  { id: 84, length: 37, breadth: 30, area: 1119, facing: "N" },
  { id: 85, length: 37, breadth: 30, area: 1122, facing: "N" },
  { id: 86, length: 52, breadth: 30, area: 1563, facing: "N" },
  { id: 87, length: 53, breadth: 30, area: 1588, facing: "NW" },
  { id: 88, length: 35, breadth: 30, area: 1038, facing: "E" },
  { id: 89, length: 35, breadth: 30, area: 1038, facing: "E" },
  { id: 90, length: 35, breadth: 30, area: 1038, facing: "E" },
  { id: 91, length: 35, breadth: 30, area: 1038, facing: "E" },
  { id: 92, length: 35, breadth: 30, area: 1038, facing: "E" },
  { id: 93, length: 35, breadth: 30, area: 1038, facing: "E" },
  { id: 94, length: 35, breadth: 30, area: 1038, facing: "E" },
  { id: 95, length: 35, breadth: 30, area: 1038, facing: "E" },
  { id: 96, length: 35, breadth: 30, area: 1038, facing: "E" },
  { id: 97, length: 43, breadth: 30, area: 1300, facing: "NE" },
  { id: 98, length: 43, breadth: 30, area: 1300, facing: "NW" },
  { id: 99, length: 35, breadth: 30, area: 1038, facing: "W" },
  { id: 100, length: 35, breadth: 30, area: 1038, facing: "W" },
  { id: 101, length: 35, breadth: 30, area: 1038, facing: "W" },
  { id: 102, length: 35, breadth: 30, area: 1038, facing: "W" },
  { id: 103, length: 35, breadth: 30, area: 1038, facing: "W" },
  { id: 104, length: 35, breadth: 30, area: 1038, facing: "W" },
  { id: 105, length: 35, breadth: 30, area: 1038, facing: "W" },
  { id: 106, length: 35, breadth: 30, area: 1038, facing: "W" },
  { id: 107, length: 35, breadth: 30, area: 1038, facing: "W" },
  { id: 108, length: 52, breadth: 30, area: 1549, facing: "W" },
  { id: 109, length: 49, breadth: 30, area: 1476, facing: "W" },
  { id: 110, length: 47, breadth: 30, area: 1402, facing: "W" },
  { id: 111, length: 44, breadth: 30, area: 1329, facing: "W" },
  { id: 112, length: 42, breadth: 30, area: 1256, facing: "W" },
  { id: 113, length: 39, breadth: 30, area: 1182, facing: "W" },
  { id: 114, length: 37, breadth: 30, area: 1109, facing: "W" },
  { id: 115, length: 35, breadth: 30, area: 1036, facing: "W" },
  { id: 116, length: 46, breadth: 30, area: 1372, facing: "SW" },
];

const cornerPlots = [1, 2, 9, 16, 23, 24, 42, 43, 60, 61, 72, 73, 76, 80, 83, 87, 97, 98, 108, 116];

// Plot 11 = registered (red), specific plots = booked (sky blue)
const registeredPlots = [11];
const bookedPlots = [2, 3, 6, 9, 10, 24, 27, 28, 43, 44, 60, 86, 87, 97];

const PRICE_PER_SQFT = 1999;

export const plots: PlotData[] = plotDetails.map((p) => {
  const isCorner = cornerPlots.includes(p.id);
  let status: PlotData["status"] = "available";
  if (registeredPlots.includes(p.id)) status = "registered";
  else if (bookedPlots.includes(p.id)) status = "booked";

  const totalAmount = p.area * PRICE_PER_SQFT;

  return {
    id: String(p.id),
    plotNo: `Plot ${p.id}`,
    length: p.length,
    breadth: p.breadth,
    area: p.area,
    facing: p.facing,
    status,
    pricePerSqft: PRICE_PER_SQFT,
    totalAmount,
    ...(isCorner ? { corner: true } : {}),
  };
});

export const pp1: PlotData = {
  id: "PP1",
  plotNo: "PP1",
  length: 54,
  breadth: 30,
  area: 1630,
  facing: "-",
  status: "available",
  pricePerSqft: PRICE_PER_SQFT,
  totalAmount: 1630 * PRICE_PER_SQFT,
};

export const pp2: PlotData = {
  id: "PP2",
  plotNo: "PP2",
  length: 20,
  breadth: 30,
  area: 606,
  facing: "-",
  status: "available",
  pricePerSqft: PRICE_PER_SQFT,
  totalAmount: 606 * PRICE_PER_SQFT,
};

export const getPlotById = (id: string): PlotData | undefined =>
  id === "PP1" ? pp1 : id === "PP2" ? pp2 : plots.find((p) => p.id === id);
