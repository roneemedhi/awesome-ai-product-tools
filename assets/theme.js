/* Pre-paint theme: saved choice wins, else OS preference. External only,
   live CSP is script-src 'self' https://auth.productbyronee.me, no unsafe-inline. */
try {
  var saved = localStorage.getItem('awesome-tools-theme');
  var theme = (saved === 'light' || saved === 'dark')
    ? saved
    : (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  document.documentElement.dataset.theme = theme;
} catch (e) {
  document.documentElement.dataset.theme = 'light';
}
