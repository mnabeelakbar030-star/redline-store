export const themes = [
  { id: "light-studio", label: "Light Studio", swatch: ["#FAFAF8", "#1F2A24"] },
  { id: "midnight", label: "Midnight", swatch: ["#0E0F12", "#C8A97E"] },
  { id: "warm-clay", label: "Warm Clay", swatch: ["#FBF6F1", "#8A3B24"] },
  { id: "ocean", label: "Ocean", swatch: ["#FFFFFF", "#1B4B8F"] },
] as const;
export type ThemeId = (typeof themes)[number]["id"];
export const defaultTheme: ThemeId = "light-studio";
export const themeKey = "maison-theme";
export const isTheme = (id: unknown): id is ThemeId =>
  themes.some((theme) => theme.id === id);
export const themeScript = `(function(){var id=${JSON.stringify(defaultTheme)};try{var v=localStorage.getItem(${JSON.stringify(themeKey)});if(${JSON.stringify(themes.map((t) => t.id))}.includes(v))id=v}catch(e){}document.documentElement.dataset.theme=id})();`;
