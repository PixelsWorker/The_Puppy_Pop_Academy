export function normalizeRoutePath(path: string): string {
  if (!path) return "/";
  const clean = path.split("?")[0]?.split("#")[0] ?? "/";
  const trimmed = clean.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

export function getNavMatch(
  pathname: string | null | undefined,
  href: string
): { isActive: boolean; isExact: boolean } {
  const current = normalizeRoutePath(pathname ?? "/");
  const target = normalizeRoutePath(href);

  if (target === "/") {
    const same = current === "/";
    return { isActive: same, isExact: same };
  }

  const isExact = current === target;
  const isActive = isExact || current.startsWith(`${target}/`);
  return { isActive, isExact };
}
