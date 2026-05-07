export type CrowdLevel = "Low" | "Medium" | "High";

export interface Bus {
  id: string;
  number: string;
  route: string;
  driver: string;
  lat: number;
  lng: number;
  speed: number;
  crowd: CrowdLevel;
  active: boolean;
  delayMin: number;
}

export interface BusStop {
  id: string;
  name: string;
  distanceKm: number;
  etaMin: number;
}

export const initialBuses: Bus[] = [
  { id: "b1", number: "BUS-101", route: "Downtown ↔ Airport", driver: "Ravi K.", lat: 30, lng: 30, speed: 38, crowd: "Low", active: true, delayMin: 1 },
  { id: "b2", number: "BUS-204", route: "University ↔ Mall", driver: "Anita S.", lat: 50, lng: 60, speed: 42, crowd: "Medium", active: true, delayMin: 3 },
  { id: "b3", number: "BUS-309", route: "Tech Park ↔ Station", driver: "Mohit P.", lat: 70, lng: 40, speed: 35, crowd: "High", active: true, delayMin: 6 },
  { id: "b4", number: "BUS-412", route: "Beach ↔ Old City", driver: "Sara M.", lat: 40, lng: 75, speed: 30, crowd: "Low", active: false, delayMin: 0 },
  { id: "b5", number: "BUS-518", route: "Hospital ↔ Suburb", driver: "Karan J.", lat: 65, lng: 20, speed: 45, crowd: "Medium", active: true, delayMin: 2 },
];

export const busStops: BusStop[] = [
  { id: "s1", name: "Central Square", distanceKm: 0.4, etaMin: 2 },
  { id: "s2", name: "Riverside Ave", distanceKm: 1.2, etaMin: 5 },
  { id: "s3", name: "Tech Park Gate", distanceKm: 2.0, etaMin: 8 },
  { id: "s4", name: "Mall Junction", distanceKm: 3.1, etaMin: 12 },
];

export const routes = [
  "Downtown ↔ Airport",
  "University ↔ Mall",
  "Tech Park ↔ Station",
  "Beach ↔ Old City",
  "Hospital ↔ Suburb",
];

export type BusStatus = "Running" | "Delayed" | "Cancelled";

export const busStatus = (b: { active: boolean; delayMin: number }): BusStatus => {
  if (!b.active) return "Cancelled";
  if (b.delayMin >= 5) return "Delayed";
  return "Running";
};

export const statusColor = (s: BusStatus) => {
  if (s === "Running") return "bg-success text-success-foreground";
  if (s === "Delayed") return "bg-warning text-warning-foreground";
  return "bg-destructive text-destructive-foreground";
};

export const locations = [
  "Central Square",
  "Airport Terminal 1",
  "University Gate",
  "City Mall",
  "Tech Park",
  "Railway Station",
  "Beach Road",
  "Old City",
  "City Hospital",
  "Suburb Heights",
  "Riverside Ave",
  "Mall Junction",
];

export interface SearchResult {
  busNumber: string;
  route: string;
  etaMin: number;
  durationMin: number;
  crowd: CrowdLevel;
  fare: number;
}

export const generateSearchResults = (from: string, to: string): SearchResult[] => {
  const seed = (from.length + to.length) || 1;
  return [
    { busNumber: "BUS-101", route: `${from} ↔ ${to}`, etaMin: 3 + (seed % 4), durationMin: 22 + (seed % 6), crowd: "Low", fare: 25 },
    { busNumber: "BUS-204", route: `${from} ↔ ${to}`, etaMin: 6 + (seed % 5), durationMin: 18 + (seed % 4), crowd: "Medium", fare: 30 },
    { busNumber: "BUS-309", route: `${from} ↔ ${to}`, etaMin: 11 + (seed % 6), durationMin: 26, crowd: "High", fare: 20 },
  ];
};

export interface TripRecord {
  id: string;
  date: string;
  from: string;
  to: string;
  bus: string;
  durationMin: number;
  status: "Completed" | "Cancelled";
}

export const passengerTrips: TripRecord[] = [
  { id: "t1", date: "May 4", from: "Central Square", to: "Airport Terminal 1", bus: "BUS-101", durationMin: 28, status: "Completed" },
  { id: "t2", date: "May 2", from: "University Gate", to: "City Mall", bus: "BUS-204", durationMin: 19, status: "Completed" },
  { id: "t3", date: "Apr 30", from: "Tech Park", to: "Railway Station", bus: "BUS-309", durationMin: 0, status: "Cancelled" },
  { id: "t4", date: "Apr 28", from: "Beach Road", to: "Old City", bus: "BUS-412", durationMin: 24, status: "Completed" },
];

export const driverTrips: TripRecord[] = [
  { id: "d1", date: "May 4", from: "Downtown", to: "Airport", bus: "BUS-101", durationMin: 32, status: "Completed" },
  { id: "d2", date: "May 3", from: "Airport", to: "Downtown", bus: "BUS-101", durationMin: 30, status: "Completed" },
  { id: "d3", date: "May 2", from: "Downtown", to: "Airport", bus: "BUS-101", durationMin: 35, status: "Completed" },
  { id: "d4", date: "May 1", from: "Downtown", to: "Airport", bus: "BUS-101", durationMin: 0, status: "Cancelled" },
];

export const frequentRoutes = [
  { from: "Central Square", to: "Airport Terminal 1", count: 12 },
  { from: "University Gate", to: "City Mall", count: 8 },
  { from: "Tech Park", to: "Railway Station", count: 5 },
];

export const crowdColor = (c: CrowdLevel) => {
  if (c === "Low") return "bg-success text-success-foreground";
  if (c === "Medium") return "bg-warning text-warning-foreground";
  return "bg-destructive text-destructive-foreground";
};

export const crowdDot = (c: CrowdLevel) => {
  if (c === "Low") return "bg-success";
  if (c === "Medium") return "bg-warning";
  return "bg-destructive";
};