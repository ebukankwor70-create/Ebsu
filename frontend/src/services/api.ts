import { faculties as fallback, news as fallbackNews } from "../components/content";

const API_URL = process.env.API_URL ?? "http://127.0.0.1:4000/api";

// Uses the built-in sample list if the backend cannot be reached.
export async function getFaculties(): Promise<ReadonlyArray<readonly [string, string]>> {
  try {
    const res = await fetch(`${API_URL}/faculties`, { cache: "no-store", signal: AbortSignal.timeout(3000) });
    if (!res.ok) throw new Error(`API returned ${res.status}`);
    const data: { name: string; description: string }[] = await res.json();
    return data.map((f) => [f.name, f.description] as const);
  } catch (error) {
    console.warn("Using fallback faculty data:", error);
    return fallback;
  }
}

export async function getNews(): Promise<ReadonlyArray<readonly [string, string, string]>> {
  try {
    const res = await fetch(`${API_URL}/news`, { cache: "no-store", signal: AbortSignal.timeout(3000) });
    if (!res.ok) throw new Error(`API returned ${res.status}`);
    const data: { category: string; title: string; summary: string }[] = await res.json();
    return data.map((n) => [n.category, n.title, n.summary] as const);
  } catch (error) {
    console.warn("Using fallback news data:", error);
    return fallbackNews;
  }
}
