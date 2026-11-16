// Compatibility shim for next/navigation.
import { useRouterState, useRouter as useTsRouter } from "@tanstack/react-router";
export function usePathname() { return useRouterState({ select: (s) => s.location.pathname }); }
export function useRouter() {
  const r = useTsRouter();
  return { push: (to: string) => r.history.push(to), replace: (to: string) => r.history.replace(to), back: () => r.history.back(), refresh: () => r.invalidate() };
}
export function useSearchParams() { return new URLSearchParams(useRouterState({ select: (s) => s.location.searchStr })); }
