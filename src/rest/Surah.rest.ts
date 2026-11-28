import { LastRead, SurahResp } from "../models/Quran";

/**
 * Normalise a list response into an array. Backends often wrap arrays in an
 * envelope like `{ data: [...] }`; calling `.filter`/`.find` on that object
 * would otherwise throw `x.filter is not a function`.
 */
function asArray(value: unknown): any[] {
  if (Array.isArray(value)) {
    return value;
  }
  if (value && typeof value === 'object') {
    const obj = value as Record<string, unknown>;
    for (const key of ['data', 'Data', 'result', 'items', 'payload']) {
      if (Array.isArray(obj[key])) {
        return obj[key] as any[];
      }
    }
  }
  return [];
}

class Surah {
  private readonly baseUrl: string;

  public constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  async get() {
    try {
      const response = await fetch(`${this.baseUrl}/quran/surah`)
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      return asArray(await response.json());
    } catch (error) {
      throw new Error(`error: ${error}`);
    }
  }

  async fetchSurahs(): Promise<SurahResp[]> {
    try {
      const response = await fetch(`${this.baseUrl}/quran/surah`);
      const data = await response.json();
      return asArray(data);
    } catch (error) {
      console.error('Error fetching surahs:', error);
      return [];
    }
  };

  async getAllAyah() {
    try {
      const response = await fetch(`${this.baseUrl}/quran/ayat`);
      const data = await response.json();
      return asArray(data);
    } catch (error) {
      console.error('Error fetching ayahs:', error);
      return [];
    }
  };

  async getAyahBySuraId(surahId: number) {
    try {
      const response = await fetch(`${this.baseUrl}/quran/ayat/${surahId}`);
      const data = await response.json();
      return asArray(data);
    } catch (error) {
      console.error('Error fetching surahs:', error);
      return [];
    }
  };

  async getLastRead(token: string): Promise<LastRead | undefined> {
    try {
      const response = await fetch(`${this.baseUrl}/quran/last-read`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      if (!response.ok) {
        console.error(await response.text());
        throw new Error(`Response status: ${response.status}`);
      }

      const data: LastRead = await response.json()
      return data;
    } catch (error) {
      console.error('Error fetching last-read:', error);
    }
  };

  async putLastRead(token: string, surahId: number, verseId: number, ayahId: number) {
    try {
      const response = await fetch(`${this.baseUrl}/quran/last-read`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          suraId: surahId,
          verseId: verseId,
          ayahId: ayahId,
         }),
      });
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }
      const data = await response.json();

      return data;
    } catch (error) {
      console.error('Error updating last-read:', error);
    }
  };
}

export default Surah;
