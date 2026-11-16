// Compatibility shim: lets code written for next/link run inside this app unchanged.
import type { AnchorHTMLAttributes, ReactNode } from "react";
type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string | { pathname?: string }; children?: ReactNode; prefetch?: boolean; scroll?: boolean; replace?: boolean; passHref?: boolean; legacyBehavior?: boolean };
export default function Link({ href, prefetch, scroll, replace, passHref, legacyBehavior, ...rest }: Props) {
  const url = typeof href === "string" ? href : (href as { pathname?: string }).pathname ?? "/";
  return <a href={url} {...rest} />;
}
