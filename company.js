(function () {
  var SECTION_HTML =
    '<section id="company" class="company" aria-labelledby="company-title">' +
    '<div class="company-head">' +
    "<div>" +
    '<img class="company-logo" src="/stroy-site/blackwood-logo.svg?v=3" alt="blackwood group" width="171" height="27" />' +
    '<p class="section-label">О компании</p>' +
    '<h2 id="company-title">Команда, которая ведёт объект до ключей</h2>' +
    "</div>" +
    '<p class="company-lead">В blackwood group более 100 человек. В одной команде работают архитекторы, инженеры и все остальные специалисты, которые нужны для качественного строительства под ключ. Проект, расчёты, площадка и сдача объекта идут без разрыва между подрядчиками.</p>' +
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
    "<p>Держит смету, сроки и связь с заказчиком. Каждый нужный специалист подключается вовремя, ответственность остаётся у blackwood group.</p>" +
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
      logo.setAttribute("aria-label", "blackwood group — на главную");
      var img = logo.querySelector(".brand-logo");
      if (!img) {
        img = document.createElement("img");
        img.className = "brand-logo";
        logo.insertBefore(img, logo.firstChild);
      }
      img.alt = "blackwood group";
      img.width = 171;
      img.height = 27;
      if (img.getAttribute("src") !== "/stroy-site/blackwood-logo.svg?v=3") {
        img.src = "/stroy-site/blackwood-logo.svg?v=3";
      }
    });
    document.querySelectorAll(".company-logo").forEach(function (img) {
      img.alt = "blackwood group";
      img.width = 171;
      img.height = 27;
      if (img.getAttribute("src") !== "/stroy-site/blackwood-logo.svg?v=3") {
        img.src = "/stroy-site/blackwood-logo.svg?v=3";
      }
    });
    document.querySelectorAll(".Footer-module__EZoWya__bottom p").forEach(function (node) {
      var text = (node.textContent || "").replace(/\s+/g, " ").trim();
      if (text.indexOf("©") === 0 && text.indexOf("blackwood group") === -1) {
        node.textContent = "© 2026 blackwood group";
      }
    });
  }

  var PROJECT_HTML =
    '<article id="aina-lake" class="aina-project" data-slider-ready="1">' +
    '<div class="aina-slider" data-slider>' +
    '<div class="aina-slider-viewport">' +
    '<div class="aina-slider-track">' +
    '<figure class="aina-slide"><img src="/stroy-site/projects/aina-lake/pool-yurts.webp" alt="Открытый бассейн Aina Lake с белыми юртами и навесами" width="1024" height="766" /></figure>' +
    '<figure class="aina-slide aina-slide-facade"><img src="/stroy-site/projects/aina-lake/facade.webp" alt="Фасад Aina Lake с золотой вывеской resort and spa" width="1400" height="1244" /></figure>' +
    '<figure class="aina-slide aina-slide-portrait"><img src="/stroy-site/projects/aina-lake/restaurant.webp" alt="Интерьер ресторана Aina Lake" width="768" height="1024" /></figure>' +
    '<figure class="aina-slide aina-slide-portrait aina-slide-pool"><img src="/stroy-site/projects/aina-lake/pool-rail.webp" alt="Бассейн Aina Lake с поручнем, шезлонгами и белой юртой" width="1200" height="1600" /></figure>' +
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

  var HOUSE_HTML =
    '<article id="country-house" class="aina-project" data-slider-ready="1" data-portfolio="3">' +
    '<div class="aina-slider" data-slider>' +
    '<div class="aina-slider-viewport"><div class="aina-slider-track">' +
    '<figure class="aina-slide aina-slide-portrait"><img src="/stroy-site/projects/country-house/facade.webp?v=2" alt="Фасад загородного дома" width="1080" height="1350" /></figure>' +
    '<figure class="aina-slide aina-slide-portrait"><img src="/stroy-site/projects/country-house/terrace.webp?v=2" alt="Терраса и участок загородного дома" width="1080" height="1350" /></figure>' +
    "</div></div>" +
    '<button type="button" class="aina-slider-btn aina-slider-prev" aria-label="Предыдущее фото">‹</button>' +
    '<button type="button" class="aina-slider-btn aina-slider-next" aria-label="Следующее фото">›</button>' +
    '<div class="aina-slider-dots" role="tablist" aria-label="Фотографии проекта"></div>' +
    "</div>" +
    '<div class="aina-project-foot"><h3>Загородный дом</h3><p>Частный дом с панорамным остеклением и террасами</p>' +
    '<button type="button" class="btn btn-outline" data-project-open>Подробнее</button></div>' +
    '<div class="aina-modal" hidden><div class="aina-modal-backdrop" data-project-close></div>' +
    '<div class="aina-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="house-modal-title">' +
    '<button type="button" class="aina-modal-close" data-project-close aria-label="Закрыть">×</button>' +
    '<p class="Projects-module__K3d-Xa__type"><span>02</span>Загородный дом</p>' +
    '<h3 id="house-modal-title">Загородный дом</h3>' +
    "<p>Загородный дом с панорамным остеклением, террасами и архитектурной подсветкой. Светлые интерьеры, выход на террасу и благоустроенный участок рассчитаны на круглогодичное проживание.</p>" +
    '<p class="aina-project-meta">Частный дом · остекление, террасы, благоустройство</p>' +
    "</div></div></article>";

  var BC_HTML =
    '<article id="business-center" class="aina-project" data-slider-ready="1" data-portfolio="4">' +
    '<div class="aina-slider" data-slider>' +
    '<div class="aina-slider-viewport"><div class="aina-slider-track">' +
    '<figure class="aina-slide"><img src="/stroy-site/projects/business-center/bc-exterior.webp?v=3" alt="Фасад бизнес-центра" width="1280" height="720" /></figure>' +
    '<figure class="aina-slide"><img src="/stroy-site/projects/business-center/bc-entrance.webp?v=3" alt="Входная группа бизнес-центра" width="1280" height="720" /></figure>' +
    "</div></div>" +
    '<button type="button" class="aina-slider-btn aina-slider-prev" aria-label="Предыдущее фото">‹</button>' +
    '<button type="button" class="aina-slider-btn aina-slider-next" aria-label="Следующее фото">›</button>' +
    '<div class="aina-slider-dots" role="tablist" aria-label="Фотографии проекта"></div>' +
    "</div>" +
    '<div class="aina-project-foot"><h3>Бизнес-центр</h3><p>Офисное здание с подиумом и входной группой</p>' +
    '<button type="button" class="btn btn-outline" data-project-open>Подробнее</button></div>' +
    '<div class="aina-modal" hidden><div class="aina-modal-backdrop" data-project-close></div>' +
    '<div class="aina-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="bc-modal-title">' +
    '<button type="button" class="aina-modal-close" data-project-close aria-label="Закрыть">×</button>' +
    '<p class="Projects-module__K3d-Xa__type"><span>03</span>Бизнес-центр</p>' +
    '<h3 id="bc-modal-title">Бизнес-центр</h3>' +
    "<p>Бизнес-центр с подиумом, входной группой и офисными этажами. Перед зданием — благоустроенная территория и удобный подъезд.</p>" +
    '<p class="aina-project-meta">Коммерческая недвижимость · офисы, входная группа</p>' +
    "</div></div></article>";

  var MALL_HTML =
    '<article id="mall" class="aina-project" data-slider-ready="1" data-portfolio="3">' +
    '<div class="aina-slider" data-slider>' +
    '<div class="aina-slider-viewport"><div class="aina-slider-track">' +
    '<figure class="aina-slide"><img src="/stroy-site/projects/mall/exterior.webp?v=2" alt="Фасад торгового центра" width="1280" height="720" /></figure>' +
    '<figure class="aina-slide"><img src="/stroy-site/projects/mall/entrance.webp?v=2" alt="Вход в торговый центр" width="1280" height="720" /></figure>' +
    '<figure class="aina-slide"><img src="/stroy-site/projects/mall/atrium.webp?v=2" alt="Атриум торгового центра" width="1280" height="720" /></figure>' +
    '<figure class="aina-slide"><img src="/stroy-site/projects/mall/gallery.webp?v=2" alt="Галерея торгового центра" width="1280" height="720" /></figure>' +
    "</div></div>" +
    '<button type="button" class="aina-slider-btn aina-slider-prev" aria-label="Предыдущее фото">‹</button>' +
    '<button type="button" class="aina-slider-btn aina-slider-next" aria-label="Следующее фото">›</button>' +
    '<div class="aina-slider-dots" role="tablist" aria-label="Фотографии проекта"></div>' +
    "</div>" +
    '<div class="aina-project-foot"><h3>Торговый центр</h3><p>Торговый центр с атриумом, галереями и входной группой</p>' +
    '<button type="button" class="btn btn-outline" data-project-open>Подробнее</button></div>' +
    '<div class="aina-modal" hidden><div class="aina-modal-backdrop" data-project-close></div>' +
    '<div class="aina-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="mall-modal-title">' +
    '<button type="button" class="aina-modal-close" data-project-close aria-label="Закрыть">×</button>' +
    '<p class="Projects-module__K3d-Xa__type"><span>04</span>Торговый центр</p>' +
    '<h3 id="mall-modal-title">Торговый центр</h3>' +
    "<p>Торговый центр со стеклянным атриумом, галереями и входной группой. Внутри — торговые этажи с общими зонами, а перед зданием — благоустроенная площадь.</p>" +
    '<p class="aina-project-meta">Коммерческая недвижимость · атриум, галереи, входная группа</p>' +
    "</div></div></article>";

  var WAREHOUSE_HTML =
    '<article id="warehouse" class="aina-project" data-slider-ready="1" data-portfolio="5">' +
    '<div class="aina-slider" data-slider>' +
    '<div class="aina-slider-viewport"><div class="aina-slider-track">' +
    '<figure class="aina-slide"><img src="/stroy-site/projects/warehouse/exterior.webp" alt="Фасад складского комплекса" width="1280" height="720" /></figure>' +
    '<figure class="aina-slide"><img src="/stroy-site/projects/warehouse/docks.webp" alt="Погрузочная зона складского комплекса" width="1280" height="720" /></figure>' +
    "</div></div>" +
    '<button type="button" class="aina-slider-btn aina-slider-prev" aria-label="Предыдущее фото">‹</button>' +
    '<button type="button" class="aina-slider-btn aina-slider-next" aria-label="Следующее фото">›</button>' +
    '<div class="aina-slider-dots" role="tablist" aria-label="Фотографии проекта"></div>' +
    "</div>" +
    '<div class="aina-project-foot"><h3>Складской комплекс</h3><p>Склад с административным блоком и погрузочной зоной</p>' +
    '<button type="button" class="btn btn-outline" data-project-open>Подробнее</button></div>' +
    '<div class="aina-modal" hidden><div class="aina-modal-backdrop" data-project-close></div>' +
    '<div class="aina-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="warehouse-modal-title">' +
    '<button type="button" class="aina-modal-close" data-project-close aria-label="Закрыть">×</button>' +
    '<p class="Projects-module__K3d-Xa__type"><span>05</span>Складской комплекс</p>' +
    '<h3 id="warehouse-modal-title">Складской комплекс</h3>' +
    "<p>Складской комплекс с административным блоком, погрузочными доками и высоким складским залом. На территории — площадка для манёвра транспорта и запас под расширение.</p>" +
    '<p class="aina-project-meta">Производство и логистика · склад, АБК, погрузочная зона</p>' +
    "</div></div></article>";

  function fillModalGallery(root) {
    var dialog = root.querySelector(".aina-modal-dialog");
    if (!dialog || dialog.querySelector(".aina-modal-gallery")) return;
    var gallery = document.createElement("div");
    gallery.className = "aina-modal-gallery";
    root.querySelectorAll(".aina-slide img").forEach(function (img) {
      var copy = document.createElement("img");
      copy.src = img.getAttribute("src");
      copy.alt = img.getAttribute("alt") || "";
      gallery.appendChild(copy);
    });
    var title = dialog.querySelector("h3");
    if (title) title.insertAdjacentElement("afterend", gallery);
    else dialog.appendChild(gallery);
  }

  function ensureNamedProject(id, html, afterId) {
    var current = document.getElementById(id);
    var portfolio = current && current.getAttribute("data-portfolio");
    if ((id === "business-center" || id === "warehouse") && current && current.querySelectorAll(".aina-slide").length !== 2) {
      current.outerHTML = html;
      return document.getElementById(id);
    }
    if (current && current.querySelector("[data-slider]") && (portfolio === "3" || portfolio === "4" || portfolio === "5")) return current;
    if (current) current.outerHTML = html;
    else {
      var anchor = afterId ? document.getElementById(afterId) : null;
      var grid = document.querySelector("#projects .Projects-module__K3d-Xa__grid");
      if (anchor) anchor.insertAdjacentHTML("afterend", html);
      else if (grid) grid.insertAdjacentHTML("beforebegin", html);
    }
    return document.getElementById(id);
  }

  function trimPortfolioGrid() {
    var grid = document.querySelector("#projects .Projects-module__K3d-Xa__grid");
    if (!grid) return;
    grid.querySelectorAll("h3").forEach(function (title) {
      var text = title.textContent || "";
      if (
        text.indexOf("Бизнес-центр") !== -1 ||
        text.indexOf("Складской комплекс") !== -1 ||
        text.indexOf("Жилой квартал") !== -1
      ) {
        var item = title.closest("li");
        if (item) item.remove();
      }
    });
    var leftover = grid.querySelectorAll("li").length;
    grid.hidden = leftover === 0;
    var more = document.querySelector("#projects .Projects-module__K3d-Xa__more");
    if (more) more.hidden = leftover === 0;
  }

  function ensureProject() {
    var grid = document.querySelector("#projects .Projects-module__K3d-Xa__grid");
    if (!grid) return;
    var note = document.querySelector("#projects .Projects-module__K3d-Xa__note");
    if (note) {
      note.textContent =
        "Курорт, загородный дом, бизнес-центр, торговый центр и складской комплекс.";
    }
    var current = document.getElementById("aina-lake");
    if (!current) {
      grid.insertAdjacentHTML("beforebegin", PROJECT_HTML);
    } else if (!current.querySelector("[data-slider]")) {
      current.outerHTML = PROJECT_HTML;
    }
    ensureNamedProject("country-house", HOUSE_HTML, "aina-lake");
    ensureNamedProject("business-center", BC_HTML, "country-house");
    ensureNamedProject("mall", MALL_HTML, "business-center");
    ensureNamedProject("warehouse", WAREHOUSE_HTML, "mall");
    trimPortfolioGrid();
    document.querySelectorAll("#projects .aina-project").forEach(initProjectUi);
  }

  function initProjectUi(root) {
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

    fillModalGallery(root);

    var modal = root.querySelector(".aina-modal");
    function openModal() {
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      modal.querySelector(".aina-modal-close").focus();
    }
    function closeModal() {
      modal.hidden = true;
      document.body.style.overflow = "";
    }
    var openBtn = root.querySelector("[data-project-open], [data-aina-open]");
    if (openBtn) openBtn.addEventListener("click", openModal);
    modal.querySelectorAll("[data-project-close], [data-aina-close]").forEach(function (el) {
      el.addEventListener("click", closeModal);
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    document.querySelectorAll(".aina-modal").forEach(function (modal) {
      if (!modal.hidden) {
        modal.hidden = true;
        document.body.style.overflow = "";
      }
    });
  });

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
      if (label === "Офис") dd.textContent = "Республика Казахстан, город Алматы, улица Ер Тостык 3, к 7";
      if (label === "Почта" || label === "WhatsApp") {
        dt.textContent = "WhatsApp";
        var chat = document.createElement("a");
        chat.className = "link-line";
        chat.href = "https://wa.me/77021060110";
        chat.target = "_blank";
        chat.rel = "noopener noreferrer";
        chat.textContent = "Написать в WhatsApp";
        dd.replaceChildren(chat);
      }
    });

    document.querySelectorAll('#contact a[href^="mailto:"]').forEach(function (link) {
      link.href = "https://wa.me/77021060110";
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    });
  }

  function ensureContactWidget() {
    if (document.querySelector("[data-contact-widget]")) return;
    var widget = document.createElement("div");
    widget.className = "contact-widget";
    widget.setAttribute("data-contact-widget", "");
    widget.innerHTML =
      '<div class="contact-widget-menu" hidden>' +
      '<a class="contact-widget-action" href="tel:+77761111140">Позвонить · +7 776 111 1140</a>' +
      '<a class="contact-widget-action" href="tel:+77021060110">Позвонить · +7 702 106 0110</a>' +
      '<a class="contact-widget-action contact-widget-whatsapp" href="https://wa.me/77021060110" target="_blank" rel="noopener noreferrer">Написать в WhatsApp</a>' +
      "</div>" +
      '<button type="button" class="contact-widget-toggle" aria-expanded="false" aria-label="Связаться">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.33 4.94L2 22l5.39-1.41a10 10 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.84C21.94 6.4 17.5 2 12.04 2zm5.75 13.99c-.24.68-1.4 1.25-1.94 1.33-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.93-4.36-.14-.19-1.15-1.53-1.15-2.92 0-1.39.73-2.07.99-2.35.26-.28.57-.35.76-.35h.55c.17 0 .41-.07.64.49.24.58.82 2 .89 2.15.07.15.12.32.02.51-.1.19-.15.31-.3.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.28.76 1.25 1.63 2.03 1.12 1 2.07 1.31 2.36 1.46.29.15.46.12.63-.07.17-.19.73-.85.93-1.14.2-.29.39-.24.66-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.7-.17 1.38z"/></svg>' +
      "</button>";
    document.body.appendChild(widget);

    var toggle = widget.querySelector(".contact-widget-toggle");
    var menu = widget.querySelector(".contact-widget-menu");
    function setOpen(open) {
      widget.classList.toggle("is-open", open);
      menu.hidden = !open;
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Закрыть меню связи" : "Связаться");
    }
    toggle.addEventListener("click", function () {
      setOpen(menu.hidden);
    });
    document.addEventListener("click", function (event) {
      if (!widget.contains(event.target)) setOpen(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setOpen(false);
    });
  }

  var CITY_HTML =
    '<section id="city-statement" class="city-statement" aria-labelledby="city-statement-title">' +
    '<div class="city-statement-frame">' +
    '<span class="city-statement-edge city-statement-edge-t" aria-hidden="true"></span>' +
    '<span class="city-statement-edge city-statement-edge-r" aria-hidden="true"></span>' +
    '<span class="city-statement-edge city-statement-edge-b" aria-hidden="true"></span>' +
    '<span class="city-statement-edge city-statement-edge-l" aria-hidden="true"></span>' +
    '<h2 id="city-statement-title">' +
    "<span><span>Мы строим</span></span>" +
    "<span><span>будущее</span></span>" +
    '<span class="is-gold"><span>города Алматы</span></span>' +
    "</h2>" +
    '<div class="city-statement-action">' +
    '<a class="btn btn-primary" href="#contact">Обсудить проект <svg viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M3 11 11 3M4.5 3H11v6.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="square"></path></svg></a>' +
    "</div></div></section>";

  var cityScrollBound = false;

  function cityProgress(block) {
    var rect = block.getBoundingClientRect();
    var vh = window.innerHeight || 1;
    var enter = vh * 0.88;
    var holdTop = vh * 0.38;
    var leave = vh * 0.18;
    var p = 0;
    if (rect.top >= enter) p = 0;
    else if (rect.top > holdTop) p = (enter - rect.top) / (enter - holdTop);
    else if (rect.bottom > leave) p = 1;
    else p = Math.max(0, rect.bottom / leave);
    return Math.max(0, Math.min(1, p));
  }

  function drawPart(progress, start) {
    return Math.max(0, Math.min(1, (progress - start) / 0.25));
  }

  function updateCityStatement() {
    var block = document.getElementById("city-statement");
    if (!block) return;
    var reduced =
      document.documentElement.dataset.motion === "reduced" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var p = reduced ? 1 : cityProgress(block);
    var text = reduced ? 1 : Math.max(0, Math.min(1, (p - 0.38) / 0.62));
    block.style.setProperty("--p", p.toFixed(3));
    block.style.setProperty("--draw-t", drawPart(p, 0).toFixed(3));
    block.style.setProperty("--draw-r", drawPart(p, 0.25).toFixed(3));
    block.style.setProperty("--draw-b", drawPart(p, 0.5).toFixed(3));
    block.style.setProperty("--draw-l", drawPart(p, 0.75).toFixed(3));
    block.style.setProperty("--text", text.toFixed(3));
    block.classList.toggle("is-ready", text > 0.85);
  }

  function bindCityStatement() {
    if (cityScrollBound) {
      updateCityStatement();
      return;
    }
    cityScrollBound = true;
    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        ticking = false;
        updateCityStatement();
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    updateCityStatement();
  }

  function ensureCityStatement() {
    var metal = document.getElementById("metal-construction");
    if (!metal || !metal.parentNode) return;
    var block = document.getElementById("city-statement");
    if (
      !block ||
      block.querySelector(".city-statement-square") ||
      !block.querySelector(".city-statement-frame") ||
      !block.querySelector(".city-statement-action") ||
      (block.textContent || "").indexOf("Мы строим") === -1
    ) {
      if (block) block.outerHTML = CITY_HTML;
      else metal.insertAdjacentHTML("beforebegin", CITY_HTML);
      block = document.getElementById("city-statement");
    } else if (block.nextElementSibling !== metal) {
      metal.parentNode.insertBefore(block, metal);
    }
    bindCityStatement();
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
      ensureCityStatement();
      ensureContactWidget();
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
