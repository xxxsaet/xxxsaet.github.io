// O'yin ochiq turganda har 4 daqiqada "hali o'ynayapti" deb bildiradi: hisoblagich 5 daqiqa jim turganni onlayn sanamaydi
{
  const game = document.currentScript.dataset.game;
  setInterval(() => { if (!document.hidden && window.umami) umami.track("oynayapti", { oyin: game }); }, 240000);
}
