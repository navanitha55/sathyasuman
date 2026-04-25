import { useQuery } from "@tanstack/react-query";

const SHEET_ID = "1on1CvOwXuGq6eYFidyJDtrqf6ASbxWBX-Sm-coLg5VI";
const CSV_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv`;

export interface SheetRow {
  date: string;
  name: string;
  phone: string;
  plot: string;
  amount: string;
  screenshotLink: string;
}

function parseCSV(csv: string): SheetRow[] {
  const lines = csv.split("\n").filter((line) => line.trim() !== "");
  
  // Find the header row (contains "Date", "Name", etc.)
  let headerIndex = -1;
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].toLowerCase().includes('"date"') && lines[i].toLowerCase().includes('"name"')) {
      headerIndex = i;
      break;
    }
  }

  if (headerIndex === -1) return [];

  const dataLines = lines.slice(headerIndex + 1);
  const rows: SheetRow[] = [];

  for (const line of dataLines) {
    const cols = parseCSVLine(line);
    // Skip empty rows
    if (cols.every((c) => c.trim() === "")) continue;

    rows.push({
      date: cols[0]?.trim() || "",
      name: cols[1]?.trim() || "",
      phone: cols[2]?.trim() || "",
      plot: cols[3]?.trim() || "",
      amount: cols[4]?.trim() || "",
      screenshotLink: cols[5]?.trim() || "",
    });
  }

  return rows;
}

function parseCSVLine(line: string): string[] {
  const result: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === "," && !inQuotes) {
      result.push(current);
      current = "";
    } else {
      current += char;
    }
  }
  result.push(current);
  return result;
}

export function useGoogleSheetData() {
  return useQuery({
    queryKey: ["google-sheet-data"],
    queryFn: async (): Promise<SheetRow[]> => {
      const response = await fetch(CSV_URL);
      if (!response.ok) throw new Error("Failed to fetch sheet data");
      const text = await response.text();
      return parseCSV(text);
    },
    refetchInterval: 30000, // Auto-refresh every 30 seconds
    staleTime: 15000,
  });
}
