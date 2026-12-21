// 갤러리 상세 페이지: 사진을 누르면 크게 보기. 좌우 화살표로 넘기고 Esc 로 닫기.
(function () {
  var list = document.querySelector("[data-lightbox]");
  if (!list) return;
  var links = Array.prototype.slice.call(list.querySelectorAll("a"));
  var index = 0, opener = null;

  var box = document.createElement("div");
  box.className = "lightbox";
  box.hidden = true;
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", "Photo viewer");
  box.innerHTML =
    '<button class="lightbox__btn lightbox__close" type="button" aria-label="Close">&times;</button>' +
    '<button class="lightbox__btn lightbox__prev" type="button" aria-label="Previous photo">&lsaquo;</button>' +
    '<img class="lightbox__img" alt="">' +
    '<button class="lightbox__btn lightbox__next" type="button" aria-label="Next photo">&rsaquo;</button>' +
    '<p class="lightbox__count"></p>';
  document.body.appendChild(box);
  var img = box.querySelector("img");
  var count = box.querySelector(".lightbox__count");
  var many = links.length > 1;
  box.querySelector(".lightbox__prev").hidden = !many;
  box.querySelector(".lightbox__next").hidden = !many;

  function show(i) {
    index = (i + links.length) % links.length;
    img.src = links[index].href;
    img.alt = links[index].querySelector("img").alt;
    count.textContent = many ? (index + 1) + " / " + links.length : "";
  }
  function open(i) {
    opener = document.activeElement;
    show(i);
    box.hidden = false;
    document.body.style.overflow = "hidden";
    box.querySelector(".lightbox__close").focus();
  }
  function close() {
    box.hidden = true;
    document.body.style.overflow = "";
    if (opener) opener.focus();
  }

  links.forEach(function (a, i) {
    a.addEventListener("click", function (e) { e.preventDefault(); open(i); });
  });
  box.addEventListener("click", function (e) {
    if (e.target === box || e.target.classList.contains("lightbox__close")) close();
    else if (e.target.classList.contains("lightbox__prev")) show(index - 1);
    else if (e.target.classList.contains("lightbox__next") || (e.target === img && many)) show(index + 1);
  });
  document.addEventListener("keydown", function (e) {
    if (box.hidden) return;
    if (e.key === "Escape") close();
    else if (many && e.key === "ArrowLeft") show(index - 1);
    else if (many && e.key === "ArrowRight") show(index + 1);
    else if (e.key === "Tab") {
      var btns = Array.prototype.filter.call(box.querySelectorAll("button"), function (b) { return !b.hidden; });
      var at = btns.indexOf(document.activeElement);
      e.preventDefault();
      btns[(at + (e.shiftKey ? -1 : 1) + btns.length) % btns.length].focus();
    }
  });
})();
