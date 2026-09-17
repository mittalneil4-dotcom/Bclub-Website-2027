import { useEffect, ReactNode } from "react";

const DARK_THEME = "dark";

export const useTheme = () => {
  return { theme: DARK_THEME };
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(DARK_THEME);
  }, []);

  return <>{children}</>;
};
