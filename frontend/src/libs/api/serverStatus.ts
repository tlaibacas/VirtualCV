const API_URL = process.env.NEXT_PUBLIC_API_URL;
export const TIMEOUT: number = 15000;
export const LOADING_DELAY: number = 10000;
export async function getServerStatus(): Promise<boolean> {
  try {
    const [res] = await Promise.all([
      fetch(`${API_URL}/server-status`, {
        signal: AbortSignal.timeout(TIMEOUT),
      }),
    ]);

    return res.ok;
  } catch {
    return false;
  }
}
