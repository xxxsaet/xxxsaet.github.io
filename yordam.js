// Xabarni sahifadan chiqmasdan yuboradi. JavaScript ishlamasa, forma oddiy usulda yuboriladi
const form = document.getElementById("yoz"), say = document.getElementById("holat"), btn = form.querySelector("button");
form.addEventListener("submit", async e => {
  e.preventDefault();
  const data = new FormData(form);
  if (String(data.get("Xabar")).trim().length < 5) { say.textContent = "Xabaringizni biroz batafsilroq yozing."; return; }
  const to = String(data.get("Aloqa")).trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) data.set("email", to); // pochtada "javob berish" shu manzilga ketadi
  data.set("subject", `${data.get("Mavzu")}: ${data.get("Oʻyin")}`);
  data.set("Qurilma", `${navigator.userAgent}, ekran ${screen.width}x${screen.height}`);
  btn.disabled = true; say.textContent = "Yuborilmoqda…";
  try {
    const r = await fetch(form.action, { method: "POST", headers: { Accept: "application/json" }, body: data });
    const ok = r.ok && (await r.json()).success;
    if (ok) form.reset();
    say.textContent = ok ? "Xabaringiz yuborildi. Rahmat!" : "Xabar yuborilmadi. Birozdan keyin yana urinib koʻring, yozganingiz shu yerda turibdi.";
  } catch (_) { say.textContent = "Internetga ulanib boʻlmadi. Yozganingiz shu yerda turibdi, qayta yuboring."; }
  btn.disabled = false;
});
