export function getYouTubeVideoId(url: string): string | null {
  try {
    const parsed = new URL(url);
    return (
      parsed.searchParams.get("v") ||
      (parsed.hostname === "youtu.be"
        ? parsed.pathname.slice(1).split("/")[0]
        : parsed.pathname.match(/\/(?:embed|shorts)\/([^/?]+)/)?.[1]) ||
      null
    );
  } catch {
    return null;
  }
}

export function getEmbedUrl(videoId: string | null): string | null {
  return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
}

// "Black Earth - Fazil Say by Rohith Varadarajan." -> "Black Earth - Fazil Say"
export function shortTitle(rawTitle: string): string {
  const cleaned = rawTitle.trim().replace(/\.$/, "");
  const withoutAuthor = cleaned
    .replace(/\s+by\s+Rohith\s+Varadarajan$/i, "")
    .trim();
  return withoutAuthor || cleaned;
}

// "Black Earth - Fazil Say by Rohith Varadarajan." -> "Black Earth"
export function compactTitle(rawTitle: string): string {
  const cleaned = rawTitle.trim().replace(/\.$/, "");
  const primary = cleaned.split(/\s+[-–|]\s+/)[0].trim();
  const withoutAuthor = primary
    .replace(/\s+by\s+Rohith\s+Varadarajan$/i, "")
    .trim();
  const withoutCover = withoutAuthor.replace(/\s+Piano\s+Cover$/i, "").trim();
  return withoutCover || cleaned;
}
