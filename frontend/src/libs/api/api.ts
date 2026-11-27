const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getServerStatus(): Promise<boolean> {
  try {
    const res = await fetch(`${API_URL}/server-status`, {
      signal: AbortSignal.timeout(15000),
    });

    return res.ok;
  } catch {
    return false;
  }
}
