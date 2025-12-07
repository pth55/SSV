export async function requestPinataSignedUrl(fileUrl: string, expires = 10) {
  const jwt = import.meta.env.VITE_PINATA_JWT as string | undefined;
  if (!jwt) throw new Error("VITE_PINATA_JWT not configured");

  const date = Math.floor(Date.now() / 1000);
  const body = { url: fileUrl, date, expires, method: "GET" };

  const res = await fetch(
    "https://api.pinata.cloud/v3/files/private/download_link",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${jwt}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    }
  );

  if (!res.ok) {
    const txt = await res.text().catch(() => "");
    throw new Error(txt || `Pinata returned ${res.status}`);
  }

  const json = await res.json();
  const signed = json?.data;
  if (!signed) throw new Error("Pinata returned no signed URL");
  return signed as string;
}
