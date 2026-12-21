import { useCallback, useEffect, useState } from 'react';

export type RouteMatch =
  | { name: 'home' }
  | { name: 'blog' }
  | { name: 'blog-post'; slug: string }
  | { name: 'about' }
  | { name: 'privacy' }
  | { name: 'contact' }
  | { name: 'not-found'; path: string };

export function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

export function matchRoute(pathname: string): RouteMatch {
  const path = normalizePath(pathname);
  if (path === '/' || path === '/index.html') return { name: 'home' };
  if (path === '/blog') return { name: 'blog' };
  if (path.startsWith('/blog/')) {
    const slug = decodeURIComponent(path.slice('/blog/'.length)).trim();
    if (slug && !slug.includes('/')) {
      return { name: 'blog-post', slug };
    }
  }
  if (path === '/about') return { name: 'about' };
  if (path === '/privacy') return { name: 'privacy' };
  if (path === '/contact') return { name: 'contact' };
  return { name: 'not-found', path };
}

export function useRouter() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/',
  );

  useEffect(() => {
    const onPopState = () => {
      setPathname(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string, options?: { hash?: string; replace?: boolean }) => {
    const targetPath = normalizePath(to);
    const fullUrl = options?.hash ? `${targetPath}#${options.hash}` : targetPath;
    const currentPath = normalizePath(window.location.pathname);

    if (targetPath !== currentPath || options?.replace) {
      if (options?.replace) {
        window.history.replaceState({}, '', fullUrl);
      } else {
        window.history.pushState({}, '', fullUrl);
      }
      setPathname(targetPath);
    }

    if (options?.hash) {
      window.setTimeout(() => {
        document.getElementById(options.hash!)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return {
    pathname,
    route: matchRoute(pathname),
    navigate,
  };
}
