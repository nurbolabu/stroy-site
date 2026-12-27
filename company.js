(function () {
  var SECTION_HTML =
    '<section id="company" class="company" aria-labelledby="company-title">' +
    '<div class="company-head">' +
    "<div>" +
    '<img class="company-logo" src="/stroy-site/blackwood-logo.png?v=2" alt="Blackwood" width="638" height="124" />' +
    '<p class="section-label">О компании</p>' +
    '<h2 id="company-title">Команда, которая ведёт объект до ключей</h2>' +
    "</div>" +
    '<p class="company-lead">В Blackwood более 100 человек. В одной команде работают архитекторы, инженеры и все остальные специалисты, которые нужны для качественного строительства под ключ. Проект, расчёты, площадка и сдача объекта идут без разрыва между подрядчиками.</p>' +
    "</div>" +
    '<dl class="company-facts">' +
    "<div><dt>100+</dt><dd>человек в команде</dd></div>" +
    "<div><dt>20+</dt><dd>выполненных проектов</dd></div>" +
    "<div><dt>100%</dt><dd>гарантия качества</dd></div>" +
    "</dl>" +
    '<div class="company-grid">' +
    '<article class="company-card">' +
    '<div class="company-card-head"><span class="company-icon" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="M6 5h20v22H6z"></path><path d="M10 10h8v6h-8zM18 13h4v8h-7"></path><path d="M10 23h12"></path></svg></span><span class="company-num">01</span></div>' +
    "<h3>Архитекторы</h3>" +
    "<p>Собирают концепцию, планировки и облик здания под задачу бизнеса, участок и будущую эксплуатацию.</p>" +
    "</article>" +
    '<article class="company-card">' +
    '<div class="company-card-head"><span class="company-icon" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3.5v3.2"></path><circle cx="16" cy="9.2" r="2.5"></circle><path d="M14.9 11.5 8.5 27M17.1 11.5 23.5 27"></path><path d="M7 21.2c5.6 3 12.4 3 18 0"></path></svg></span><span class="company-num">02</span></div>' +
    "<h3>Инженеры</h3>" +
    "<p>Считают конструктив, фасад и инженерные системы заранее, чтобы решения проверялись расчётом, а не на площадке.</p>" +
    "</article>" +
    '<article class="company-card">' +
    '<div class="company-card-head"><span class="company-icon" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="M5 27h22M5 18h22M5 9h22"></path><path d="M8 27V9M16 27V9M24 27V9"></path><path d="M16 9V4"></path></svg></span><span class="company-num">03</span></div>' +
    "<h3>Строительная команда</h3>" +
    "<p>Ведёт фундамент, каркас, фасад и отделку по графику, с контролем геометрии и качества на каждом этапе.</p>" +
    "</article>" +
    '<article class="company-card">' +
    '<div class="company-card-head"><span class="company-icon" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="18" r="10"></circle><path d="M13 4h6M16 4v4"></path><path d="M16 12.5V18l3.8 2.4"></path></svg></span><span class="company-num">04</span></div>' +
    "<h3>Управление проектом</h3>" +
    "<p>Держит смету, сроки и связь с заказчиком. Каждый нужный специалист подключается вовремя, ответственность остаётся у Blackwood.</p>" +
    "</article>" +
    "</div>" +
    '<p class="company-note">Для качественного строительства под ключ мало одной бригады. Поэтому в компании есть проектировщики, инженеры, снабжение, производство работ и сопровождение сдачи — все, кто нужен, чтобы здание было готово к работе.</p>' +
    "</section>";

  function ensureSection() {
    if (document.getElementById("company")) return;
    var projects = document.getElementById("projects");
    if (!projects || !projects.parentNode) return;
    projects.insertAdjacentHTML("beforebegin", SECTION_HTML);
  }

  function retargetNav() {
    document.querySelectorAll('a[href="#about"]').forEach(function (link) {
      if ((link.textContent || "").replace(/\s+/g, " ").indexOf("О компании") !== -1) {
        link.setAttribute("href", "#company");
      }
    });
  }

  function applyBrand() {
    document.querySelectorAll(".Logo-module__zh8txq__logo").forEach(function (logo) {
      logo.classList.add(logo.closest("header") ? "header-brand" : "footer-brand");
      logo.setAttribute("aria-label", "Blackwood — на главную");
      var img = logo.querySelector(".brand-logo");
      if (!img) {
        img = document.createElement("img");
        img.className = "brand-logo";
        img.alt = "Blackwood";
        img.width = 638;
        img.height = 124;
        logo.insertBefore(img, logo.firstChild);
      }
      if (img.getAttribute("src") !== "/stroy-site/blackwood-logo.png?v=2") {
        img.src = "/stroy-site/blackwood-logo.png?v=2";
      }
    });
  }

  var PROJECT_HTML =
    '<article id="aina-lake" class="aina-project" data-slider-ready="1">' +
    '<div class="aina-slider" data-slider>' +
    '<div class="aina-slider-viewport">' +
    '<div class="aina-slider-track">' +
    '<figure class="aina-slide"><img src="/stroy-site/projects/aina-lake/pool-main.webp" alt="Тёплый бассейн Aina Lake" width="720" height="960" /></figure>' +
    '<figure class="aina-slide aina-slide-map"><img src="/stroy-site/projects/aina-lake/map.webp" alt="Карта зоны отдыха Aina Lake" width="1800" height="1189" /></figure>' +
    '<figure class="aina-slide"><img src="/stroy-site/projects/aina-lake/yurt.webp" alt="Юрты у бассейна зимой" width="960" height="1200" /></figure>' +
    '<figure class="aina-slide"><img src="/stroy-site/projects/aina-lake/barn.webp" alt="Барнхаусы Aina Lake" width="720" height="960" /></figure>' +
    '<figure class="aina-slide"><img src="/stroy-site/projects/aina-lake/interior.webp" alt="Интерьер зоны отдыха Aina Lake" width="1200" height="675" /></figure>' +
    "</div></div>" +
    '<button type="button" class="aina-slider-btn aina-slider-prev" aria-label="Предыдущее фото">‹</button>' +
    '<button type="button" class="aina-slider-btn aina-slider-next" aria-label="Следующее фото">›</button>' +
    '<div class="aina-slider-dots" role="tablist" aria-label="Фотографии проекта"></div>' +
    "</div>" +
    '<div class="aina-project-foot">' +
    "<h3>Aina Lake</h3>" +
    "<p>Алматинская область, Енбекшиказахский район, село Жанашар, улица Олимпиада, 7</p>" +
    '<button type="button" class="btn btn-outline" data-aina-open>Подробнее</button>' +
    "</div>" +
    '<div class="aina-modal" id="aina-modal" hidden>' +
    '<div class="aina-modal-backdrop" data-aina-close></div>' +
    '<div class="aina-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="aina-modal-title">' +
    '<button type="button" class="aina-modal-close" data-aina-close aria-label="Закрыть">×</button>' +
    '<p class="Projects-module__K3d-Xa__type"><span>01</span>Загородный курорт</p>' +
    '<h3 id="aina-modal-title">Aina Lake</h3>' +
    "<p>Загородный курорт с тёплыми бассейнами в 50 км от Алматы. На территории — горячие бассейны под открытым небом, бани на дровах, чаны у озера, юрты, коттеджи, барнхаусы и ресторан.</p>" +
    '<p class="aina-project-meta">Алматинская область, Енбекшиказахский район, село Жанашар, улица Олимпиада, 7 · бассейны, бани, проживание</p>' +
    "</div></div></article>";

  function ensureProject() {
    var grid = document.querySelector("#projects .Projects-module__K3d-Xa__grid");
    if (!grid) return;
    var note = document.querySelector("#projects .Projects-module__K3d-Xa__note");
    if (note) {
      note.textContent =
        "Реализованный объект и типы зданий, с которыми работает Blackwood.";
    }
    var current = document.getElementById("aina-lake");
    if (!current) {
      grid.insertAdjacentHTML("beforebegin", PROJECT_HTML);
    } else if (!current.querySelector("[data-slider]")) {
      current.outerHTML = PROJECT_HTML;
    }
    initProjectUi();
  }

  function initProjectUi() {
    var root = document.getElementById("aina-lake");
    if (!root || root.dataset.uiBound === "1") return;
    root.dataset.uiBound = "1";

    var slider = root.querySelector("[data-slider]");
    var track = slider.querySelector(".aina-slider-track");
    var slides = Array.prototype.slice.call(slider.querySelectorAll(".aina-slide"));
    var dots = slider.querySelector(".aina-slider-dots");
    var index = 0;

    slides.forEach(function (_, i) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.className = "aina-slider-dot";
      dot.setAttribute("aria-label", "Фото " + (i + 1));
      dot.addEventListener("click", function () {
        go(i);
      });
      dots.appendChild(dot);
    });

    function go(next) {
      index = (next + slides.length) % slides.length;
      var width = slider.querySelector(".aina-slider-viewport").clientWidth;
      track.style.transform = "translateX(" + -index * width + "px)";
      Array.prototype.forEach.call(dots.children, function (dot, i) {
        dot.classList.toggle("is-active", i === index);
      });
    }

    window.addEventListener("resize", function () {
      go(index);
    });

    slider.querySelector(".aina-slider-prev").addEventListener("click", function () {
      go(index - 1);
    });
    slider.querySelector(".aina-slider-next").addEventListener("click", function () {
      go(index + 1);
    });

    var startX = 0;
    slider.addEventListener("touchstart", function (event) {
      startX = event.changedTouches[0].clientX;
    }, { passive: true });
    slider.addEventListener("touchend", function (event) {
      var dx = event.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
    }, { passive: true });

    go(0);

    var modal = document.getElementById("aina-modal");
    function openModal() {
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      modal.querySelector(".aina-modal-close").focus();
    }
    function closeModal() {
      modal.hidden = true;
      document.body.style.overflow = "";
    }
    root.querySelector("[data-aina-open]").addEventListener("click", openModal);
    modal.querySelectorAll("[data-aina-close]").forEach(function (el) {
      el.addEventListener("click", closeModal);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !modal.hidden) closeModal();
    });
  }

  var booting = false;
  var bootTimer = 0;
  function phoneLinks(className) {
    var phones = [
      { href: "tel:+77761111140", label: "+7 776 111 1140" },
      { href: "tel:+77021060110", label: "+7 702 106 0110" },
    ];
    var wrap = document.createElement("span");
    wrap.className = className ? "contact-phones " + className : "contact-phones";
    phones.forEach(function (phone) {
      var a = document.createElement("a");
      a.href = phone.href;
      a.textContent = phone.label;
      if (className) a.className = className;
      wrap.appendChild(a);
    });
    return wrap;
  }

  function applyContacts() {
    document.querySelectorAll('a[href="tel:+77000000000"]').forEach(function (link) {
      link.replaceWith(phoneLinks(link.className));
    });

    var actions = document.querySelector(".FinalCTA-module__95TMWa__actions");
    if (actions && !actions.querySelector('a[href="tel:+77021060110"]')) {
      var current = actions.querySelector(".contact-phones, a[href^='tel:']");
      var phones = phoneLinks("link-line FinalCTA-module__95TMWa__phone");
      if (current) current.replaceWith(phones);
      else actions.appendChild(phones);
    }

    document.querySelectorAll("#contact dt").forEach(function (dt) {
      var label = (dt.textContent || "").replace(/\s+/g, " ").trim();
      var dd = dt.parentNode && dt.parentNode.querySelector("dd");
      if (!dd) return;
      if (label === "Телефон" && !dd.querySelector('a[href="tel:+77021060110"]')) {
        dd.classList.add("contact-phones");
        dd.replaceChildren(phoneLinks("link-line"));
      }
      if (label === "Офис") dd.textContent = "Ер Тостык 3, к 7";
      if (label === "Почта" || label === "WhatsApp") {
        dt.textContent = "WhatsApp";
        var chat = document.createElement("a");
        chat.className = "link-line";
        chat.href = "https://wa.me/77021060110";
        chat.target = "_blank";
        chat.rel = "noopener noreferrer";
        chat.textContent = "Написать";
        dd.replaceChildren(chat);
      }
    });

    document.querySelectorAll('#contact a[href^="mailto:"]').forEach(function (link) {
      link.href = "https://wa.me/77021060110";
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    });
  }

  function boot() {
    if (booting) return;
    booting = true;
    try {
      ensureSection();
      retargetNav();
      applyBrand();
      applyContacts();
      ensureProject();
    } finally {
      booting = false;
    }
  }

  function scheduleBoot() {
    window.clearTimeout(bootTimer);
    bootTimer = window.setTimeout(boot, 40);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  var observer = new MutationObserver(scheduleBoot);
  observer.observe(document.documentElement, { childList: true, subtree: true });
  window.setTimeout(function () {
    observer.disconnect();
    boot();
  }, 5000);
})();
