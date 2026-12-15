import { THEME_KEY } from './ui.ts'

/** The page's background (--background in styles.css), for the browser's bars (meta theme-color). */
export const BAR = { light: '#fbfbfc', dark: '#08090a' } as const

/**
 * Inline, render-blocking <head> script (runs before first paint). Theme: the stored choice,
 * else the system preference, as a class on <html> ("light" or "dark"). No flash.
 */
export function headScript(): string {
  return (
    '(function(){try{' +
    `var t=localStorage.getItem(${JSON.stringify(THEME_KEY)});` +
    'if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";' +
    'var h=document.documentElement;h.classList.remove("light","dark");h.classList.add(t);h.style.colorScheme=t;' +
    // The browser's bars follow the chosen theme, not only the system's (the metas come after this script).
    `document.addEventListener("DOMContentLoaded",function(){var m=document.querySelectorAll('meta[name="theme-color"]');for(var j=0;j<m.length;j++)m[j].setAttribute("content",t==="dark"?${JSON.stringify(BAR.dark)}:${JSON.stringify(BAR.light)})});` +
    '}catch(e){}})()'
  )
}
