// Built by @frenkiofficial — https://github.com/frenkiofficial
(function () {
  const data = BREWJA_DATA;
  let lang = "en";
  let filter = "all";

  const $ = function (id) { return document.getElementById(id); };

  $("address").textContent = data.address;
  const phone = $("phone-link");
  phone.href = data.phoneHref;
  phone.textContent = data.phoneDisplay;
  const email = $("email-link");
  email.href = "mailto:" + data.email;
  email.textContent = data.email;
  $("header-call").href = data.phoneHref;
  $("instagram-link").href = data.instagram;
  $("order-link").href = data.order;
  $("directions-link").href = data.maps;
  $("maps-btn").href = data.maps;

  function renderMenu(t) {
    const grid = $("menu-grid");
    grid.innerHTML = "";
    const items = data.menu.filter(function (item) { return filter === "all" || item.category === filter; });
    items.forEach(function (item) {
      const card = document.createElement("article");
      card.className = "menu-item";
      if (item.tag) {
        const tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = item.tag;
        card.appendChild(tag);
      }
      const title = document.createElement("h3");
      title.textContent = item.name;
      const note = document.createElement("p");
      note.textContent = item[lang];
      const price = document.createElement("p");
      price.className = "price";
      price.textContent = item.price;
      card.append(title, note, price);
      grid.appendChild(card);
    });
    $("menu-count").textContent = t.showing(items.length, data.menu.length);
  }

  function render() {
    const t = data.i18n[lang];
    document.documentElement.lang = lang;
    $("banner").textContent = t.banner;
    $("nav-menu").textContent = t.navMenu;
    $("nav-visit").textContent = t.navVisit;
    $("header-call").textContent = t.call;
    $("lang-toggle").textContent = lang === "en" ? "ES" : "EN";
    $("eyebrow").textContent = t.eyebrow;
    $("h1").textContent = t.h1;
    $("hero-text").textContent = t.hero;
    $("order-link").textContent = t.order;
    $("see-menu").textContent = t.seeMenu;
    $("directions-link").textContent = t.directions;
    $("menu-eyebrow").textContent = t.menuEyebrow;
    $("menu-title").textContent = t.menuTitle;
    $("menu-note").textContent = t.menuNote;
    $("visit-eyebrow").textContent = t.visitEyebrow;
    $("visit-title").textContent = t.visitTitle;
    $("instagram-link").textContent = t.follow;
    $("maps-btn").textContent = t.mapsBtn;
    $("hours-title").textContent = t.hoursTitle;
    $("hours-note").textContent = t.hoursNote;

    const labels = { all: t.all, coffee: t.coffee, matcha: t.matcha, chai: t.chai, smoothies: t.smoothies };
    document.querySelectorAll(".filters button").forEach(function (button) {
      button.textContent = labels[button.dataset.filter];
      button.classList.toggle("active", button.dataset.filter === filter);
    });

    const perks = $("perks");
    perks.innerHTML = "";
    t.perks.forEach(function (perk) {
      const card = document.createElement("article");
      card.className = "perk";
      const title = document.createElement("h3");
      title.textContent = perk[0];
      const text = document.createElement("p");
      text.textContent = perk[1];
      card.append(title, text);
      perks.appendChild(card);
    });

    const austinNow = new Date(new Date().toLocaleString("en-US", { timeZone: "America/Chicago" }));
    const todayName = austinNow.toLocaleDateString("en-US", { weekday: "long" });
    const hourNow = austinNow.getHours() + austinNow.getMinutes() / 60;
    const list = $("hours-list");
    list.innerHTML = "";
    data.hours.forEach(function (entry) {
      const row = document.createElement("li");
      if (entry.day === todayName) row.className = "today";
      const day = document.createElement("span");
      day.textContent = lang === "es" ? entry.dia : entry.day;
      const label = document.createElement("span");
      label.textContent = lang === "es" ? entry.etiqueta : entry.label;
      row.append(day, label);
      list.appendChild(row);
    });
    const today = data.hours.find(function (entry) { return entry.day === todayName; });
    const status = $("open-status");
    if (today && today.open !== null && hourNow >= today.open && hourNow < today.close) {
      status.textContent = t.openNow;
      status.classList.remove("closed");
    } else {
      status.textContent = t.closedNow;
      status.classList.add("closed");
    }

    renderMenu(t);
  }

  document.querySelectorAll(".filters button").forEach(function (button) {
    button.addEventListener("click", function () {
      filter = button.dataset.filter;
      render();
    });
  });
  $("lang-toggle").addEventListener("click", function () {
    lang = lang === "en" ? "es" : "en";
    render();
  });

  render();
})();
