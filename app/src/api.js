export async function API(url, method, body) {
  const res = await fetch(url, {
    method,
    credentials: "include", // 🔑 SESSION
    headers: {
      "Content-Type": "application/json"
    },
    body: body ? JSON.stringify(body) : undefined
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text);
  }

  return res.text();
}
