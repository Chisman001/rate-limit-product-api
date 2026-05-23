export function isValidUrl(url: string): boolean {
  try {
    const parsed = new URL(url);

    return (
      (parsed.protocol === "http:" ||
        parsed.protocol === "https:") &&
      url.length <= 2048
    );
  } catch {
    return false;
  }
}

export function validateUrlArray(
  urls: unknown,
  max = 20
): boolean {
  if (!Array.isArray(urls)) {
    return false;
  }

  if (urls.length > max) {
    return false;
  }

  return urls.every(
    (url) =>
      typeof url === "string" &&
      isValidUrl(url)
  );
}