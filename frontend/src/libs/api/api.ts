const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getServerStatus(): Promise<boolean> {
  const delay = new Promise((resolve) => setTimeout(resolve, 1500));

  try {
    const [res] = await Promise.all([
      fetch(`${API_URL}/server-status`, {
        signal: AbortSignal.timeout(15000),
      }),
      delay,
    ]);

    console.log("Server ping:", res.status, res.ok);

    return res.ok;
  } catch {
    await delay;
    return false;
  }
}
