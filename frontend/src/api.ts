export type Building = { id: string; code: string; name: string; lat: number; lng: number };

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:4000";

export async function getBuildings(): Promise<Building[]> {
  const res = await fetch(`${API_URL}/buildings`);
  return res.json();
}
