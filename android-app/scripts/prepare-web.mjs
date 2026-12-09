import { readFile, writeFile } from 'node:fs/promises';

const file = new URL('../www/index.html', import.meta.url);
let html = await readFile(file, 'utf8');
const old = `      var redirectUrl = window.location.origin + window.location.pathname;`;
const replacement = `      var isNativeApp = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());\n      var redirectUrl = isNativeApp ? "meatandcheese://auth/callback" : window.location.origin + window.location.pathname;`;
if (html.includes(old)) html = html.replace(old, replacement);
const oldAssign = `      window.location.assign(authUrl);`;
const replacementAssign = `      if (isNativeApp && window.Capacitor.Plugins && window.Capacitor.Plugins.Browser) {\n        window.Capacitor.Plugins.Browser.open({ url: authUrl });\n      } else {\n        window.location.assign(authUrl);\n      }`;
if (html.includes(oldAssign)) html = html.replace(oldAssign, replacementAssign);
await writeFile(file, html, 'utf8');

const bridge = `\n<script>\n(function () {\n  if (!window.Capacitor || !window.Capacitor.isNativePlatform || !window.Capacitor.isNativePlatform()) return;\n  var appPlugin = window.Capacitor.Plugins && window.Capacitor.Plugins.App;\n  if (!appPlugin || !appPlugin.addListener) return;\n  appPlugin.addListener('appUrlOpen', function (event) {\n    var incoming;\n    try { incoming = new URL(event.url); } catch (_) { return; }\n    if (incoming.protocol !== 'meatandcheese:' || incoming.hostname !== 'auth') return;\n    var hash = incoming.hash || '';\n    if (hash) { window.location.hash = hash; window.location.reload(); }\n  });\n})();\n</script>\n`;
if (!html.includes("appUrlOpen")) {
  html = html.replace('</head>', `${bridge}</head>`);
  await writeFile(file, html, 'utf8');
}
console.log('Prepared original Meat & Cheese website files for Capacitor.');
