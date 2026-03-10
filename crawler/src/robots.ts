export async function fetchRobots(baseUrl: string) {
  try {
    const response = await fetch(new URL("/robots.txt", baseUrl));
    if (!response.ok) {
      return "";
    }
    return response.text();
  } catch {
    return "";
  }
}

export function isPathAllowed(robotsContent: string, targetUrl: string) {
  if (!robotsContent.trim()) {
    return true;
  }

  const rules = robotsContent
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const pathname = new URL(targetUrl).pathname;
  let activeForAll = false;
  const disallows: string[] = [];

  for (const rule of rules) {
    const [key, ...rest] = rule.split(":");
    const value = rest.join(":").trim();

    if (key.toLowerCase() === "user-agent") {
      activeForAll = value === "*";
    }

    if (activeForAll && key.toLowerCase() === "disallow" && value) {
      disallows.push(value);
    }
  }

  return !disallows.some((disallow) => pathname.startsWith(disallow));
}
