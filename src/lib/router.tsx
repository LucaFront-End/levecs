import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

interface RouterContextValue {
  pathname: string;
  navigate: (to: string) => void;
  isActive: (path: string) => boolean;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  navigate: () => {},
  isActive: () => false,
});

function normalizePath(raw: string): string {
  const cleaned = raw.replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

function scrollToHashElement(hash: string) {
  const id = hash.replace(/^#/, '');
  if (!id) return;
  let attempts = 0;
  const tryScroll = () => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    attempts += 1;
    if (attempts < 12) {
      window.setTimeout(tryScroll, 60);
    }
  };
  window.requestAnimationFrame(tryScroll);
}

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );

  useEffect(() => {
    const handlePopState = () => {
      setPathname(normalizePath(window.location.pathname));
      if (window.location.hash) {
        scrollToHashElement(window.location.hash);
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: string) => {
    if (typeof window === 'undefined') return;

    // External URLs pass through naturally
    if (/^(https?:|mailto:|tel:)/.test(to)) {
      window.open(to, '_blank', 'noopener,noreferrer');
      return;
    }

    const [pathPart, hashPart] = to.split('#');
    const targetPath = normalizePath(pathPart || '/');
    const currentPath = normalizePath(window.location.pathname);

    if (targetPath === currentPath) {
      if (hashPart) {
        window.history.replaceState({}, '', `${targetPath}#${hashPart}`);
        scrollToHashElement(hashPart);
      } else {
        window.history.replaceState({}, '', targetPath);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const nextUrl = hashPart ? `${targetPath}#${hashPart}` : targetPath;
    window.history.pushState({}, '', nextUrl);
    setPathname(targetPath);

    if (hashPart) {
      window.setTimeout(() => scrollToHashElement(hashPart), 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const isActive = useCallback(
    (path: string) => normalizePath(path) === pathname,
    [pathname]
  );

  const value = useMemo(
    () => ({ pathname, navigate, isActive }),
    [pathname, navigate, isActive]
  );

  return (
    <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
  );
};

export function useRouter() {
  return useContext(RouterContext);
}

interface RouterLinkProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string;
}

export const RouterLink: React.FC<RouterLinkProps> = ({
  to,
  onClick,
  children,
  ...rest
}) => {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      rest.target === '_blank'
    ) {
      return;
    }
    e.preventDefault();
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
};

