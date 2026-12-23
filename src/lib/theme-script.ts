/** Light is the default; dark is only used once a visitor has chosen it. */
export const THEME_SCRIPT =
  'try{if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}catch{}';
