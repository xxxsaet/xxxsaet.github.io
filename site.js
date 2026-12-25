// O'yinchining natijasini shu brauzerdan o'qib, plitkada ko'rsatadi
for (const e of document.querySelectorAll("[data-save]")) {
  try {
    const n = Object.keys(JSON.parse(localStorage.getItem(e.dataset.save) || "{}").stars || {}).length;
    if (n) { e.textContent = `${n} / ${e.dataset.n} missiya oʻtildi`; e.hidden = false; }
  } catch (_) {}
}
// Telefonga yoki kompyuterga ilova qilib o'rnatish
const box = document.getElementById("install");
let ask;
addEventListener("beforeinstallprompt", e => { if (!box) return; e.preventDefault(); ask = e; box.hidden = false; });
if (box) box.addEventListener("click", async () => { if (!ask) return; ask.prompt(); await ask.userChoice; box.hidden = true; });
if ("serviceWorker" in navigator && isSecureContext) navigator.serviceWorker.register("/sw.js").catch(() => {});
