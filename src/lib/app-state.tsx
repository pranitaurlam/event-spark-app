import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { doc, onSnapshot, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/lib/auth";

type Theme = "light" | "dark";

type AppState = {
  theme: Theme;
  toggleTheme: () => void;
  wishlist: string[];
  toggleWishlist: (id: string) => void;
  isWished: (id: string) => boolean;
};

const AppStateContext = createContext<AppState | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [theme, setTheme] = useState<Theme>("light");
  const [guestWishlist, setGuestWishlist] = useState<string[]>(["e1", "e4"]);
  const [cloudWishlist, setCloudWishlist] = useState<string[]>([]);

  useEffect(() => {
    const stored = window.localStorage.getItem("gt-theme") as Theme | null;
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setTheme(stored ?? (prefersDark ? "dark" : "light"));
    const savedWishlist = window.localStorage.getItem("gt-wishlist");
    if (savedWishlist) setGuestWishlist(JSON.parse(savedWishlist));
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    window.localStorage.setItem("gt-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (user) return;
    window.localStorage.setItem("gt-wishlist", JSON.stringify(guestWishlist));
  }, [guestWishlist, user]);

  useEffect(() => {
    if (!user) return;
    const unsubscribe = onSnapshot(doc(db, "wishlists", user.uid), (snap) => {
      setCloudWishlist((snap.data()?.["eventIds"] as string[] | undefined) ?? []);
    });
    return unsubscribe;
  }, [user]);

  const wishlist = user ? cloudWishlist : guestWishlist;

  const toggleTheme = useCallback(() => setTheme((t) => (t === "dark" ? "light" : "dark")), []);
  const toggleWishlist = useCallback(
    (id: string) => {
      if (user) {
        const next = cloudWishlist.includes(id)
          ? cloudWishlist.filter((x) => x !== id)
          : [...cloudWishlist, id];
        void setDoc(doc(db, "wishlists", user.uid), { eventIds: next });
        return;
      }
      setGuestWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));
    },
    [user, cloudWishlist],
  );

  const value = useMemo(
    () => ({ theme, toggleTheme, wishlist, toggleWishlist, isWished: (id: string) => wishlist.includes(id) }),
    [theme, toggleTheme, wishlist, toggleWishlist],
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error("useAppState must be used inside AppStateProvider");
  return ctx;
}
