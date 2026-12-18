import { useLayoutEffect, useRef, type ComponentProps } from "react";
import {
  Link,
  useLocation,
  useNavigationType,
  useResolvedPath,
} from "react-router";
import { useReducedMotion } from "motion/react";
import meta from "./meta.json";

export function usePage() {
  const { pathname } = useLocation();
  const slug = pathname.split("/")[1];
  return (Object.hasOwn(meta, slug) ? slug : "") as keyof typeof meta;
}

export function SiteLink(props: ComponentProps<typeof Link>) {
  const current = useLocation();
  const next = useResolvedPath(props.to);
  const reduced = useReducedMotion();
  const samePage = current.pathname === next.pathname;
  return (
    <Link
      {...props}
      aria-current={
        samePage && current.hash === next.hash
          ? next.hash
            ? "location"
            : "page"
          : undefined
      }
      viewTransition={!samePage && !reduced}
    />
  );
}

// Only scroll through intermediate sections when the visitor chose an anchor
// on this page. For a new page, position the destination before the first paint.
export function useRouteScroll() {
  const { key, pathname, hash } = useLocation();
  const action = useNavigationType();
  const previous = useRef<string | null>(null);
  const positions = useRef(new Map<string, number>());
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const original = history.scrollRestoration;
    history.scrollRestoration = "manual";
    return () => {
      history.scrollRestoration = original;
    };
  }, []);

  useLayoutEffect(() => {
    const saved = action === "POP" ? positions.current.get(key) : undefined;
    const smooth =
      previous.current === pathname && action !== "POP" && !reduced;
    previous.current = pathname;
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    const focus = target ?? document.querySelector("main");
    if (focus && saved === undefined) {
      if (!focus.hasAttribute("tabindex")) focus.tabIndex = -1;
      focus.focus({ preventScroll: true });
    }
    const behavior = smooth ? "smooth" : "instant";
    if (target && saved === undefined) target.scrollIntoView({ behavior });
    else window.scrollTo({ top: saved ?? 0, behavior });

    const save = () => positions.current.set(key, window.scrollY);
    save();
    window.addEventListener("scroll", save, { passive: true });
    return () => window.removeEventListener("scroll", save);
  }, [key, pathname, hash, action, reduced]);
}
