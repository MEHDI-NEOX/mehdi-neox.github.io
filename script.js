// افکت تایپ برای کادر کد
const code = document.querySelector(".code");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (code && !reduceMotion) {
  const walker = document.createTreeWalker(code, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);

  // هر حرف جدا و مخفی می‌شود تا اندازه‌ی کادر تغییر نکند
  const chars = [];
  textNodes.forEach((node) => {
    const parts = [...node.textContent].map((letter) => {
      const el = document.createElement("char");
      el.textContent = letter;
      el.style.visibility = "hidden";
      chars.push(el);
      return el;
    });
    node.replaceWith(...parts);
  });

  let index = 0;
  function type() {
    if (index >= chars.length) return;
    chars[index++].style.visibility = "visible";
    setTimeout(type, 45); // سرعت تایپ (میلی‌ثانیه)
  }
  setTimeout(type, 1000);
}