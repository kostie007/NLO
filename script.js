(() => {
  "use strict";
  document.documentElement.classList.add("js-ready");

  const products = [
    {id:"iced-coffee",name:"Айс кофе",category:"drinks-special",categoryName:"Фирменные напитки",price:400,unit:"400 мл",desc:"Кофейная классика со льдом.",tag:"Хит",image:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=85"},
    {id:"strawberry-lemonade",name:"Клубничный лимонад",category:"drinks-special",categoryName:"Фирменные напитки",price:400,unit:"400 мл",desc:"Яркий ягодный вкус и прохлада.",image:"https://images.unsplash.com/photo-1513558161293-cda2ea0de5b4?auto=format&fit=crop&w=800&q=85"},
    {id:"mango-passion",name:"Лимонад Манго-маракуйя",category:"drinks-special",categoryName:"Фирменные напитки",price:400,unit:"400 мл",desc:"Тропическое настроение в стакане.",image:"https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=800&q=85"},
    {id:"citrus-balls",name:"Цитрусовый с джус-боллами",category:"drinks-special",categoryName:"Фирменные напитки",price:400,unit:"400 мл",desc:"Цитрусовый напиток с яркими шариками.",image:"https://images.unsplash.com/photo-1513558161293-cda2ea0de5b4?auto=format&fit=crop&w=800&q=85"},
    {id:"chicken-burger",name:"НЛО Бургер Курица",category:"burgers",categoryName:"НЛО бургеры",price:450,unit:"230 г",desc:"Фирменный бургер с курицей.",tag:"Фирменный",image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=85"},
    {id:"cheese-burger",name:"НЛО Бургер сырный",category:"burgers",categoryName:"НЛО бургеры",price:450,unit:"220 г",desc:"Сырный вкус в фирменной булочке.",image:"https://images.unsplash.com/photo-1553979459-d2229ba7433a?auto=format&fit=crop&w=800&q=85"},
    {id:"tom-yum-chicken",name:"НЛО бургер с курицей Том Ям",category:"burgers",categoryName:"НЛО бургеры",price:450,unit:"230 г",desc:"Курица и яркий вкус Том Ям.",image:"https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=85"},
    {id:"tom-yum-shrimp",name:"НЛО-бургер Креветка Том Ям",category:"burgers",categoryName:"НЛО бургеры",price:550,unit:"220 г",desc:"Креветка с соусом Том Ям.",tag:"Хит",image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=85"},
    {id:"sweet-burger",name:"Сладкий НЛО бургер",category:"burgers",categoryName:"НЛО бургеры",price:400,unit:"200 г",desc:"Сладкая новинка!",tag:"Новинка",image:"https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=800&q=85"},
    {id:"grill-sauce",name:"Соус гриль",category:"sauces",categoryName:"Соусы",price:60,unit:"50 мл",desc:"Соус с ароматом дымка.",image:"https://images.unsplash.com/photo-1472476443507-c7a5948772fc?auto=format&fit=crop&w=800&q=85"},
    {id:"tom-yum-sauce",name:"Соус Том Ям",category:"sauces",categoryName:"Соусы",price:60,unit:"50 мл",desc:"Пряный соус с характером.",tag:"Острый",image:"https://images.unsplash.com/photo-1472476443507-c7a5948772fc?auto=format&fit=crop&w=800&q=85"},
    {id:"cheese-sauce",name:"Сырный соус",category:"sauces",categoryName:"Соусы",price:60,unit:"50 мл",desc:"Нежный сливочно-сырный вкус.",image:"https://images.unsplash.com/photo-1472476443507-c7a5948772fc?auto=format&fit=crop&w=800&q=85"},
    {id:"tomato-sauce",name:"Томатный соус",category:"sauces",categoryName:"Соусы",price:60,unit:"50 мл",desc:"Классический томатный соус.",image:"https://images.unsplash.com/photo-1472476443507-c7a5948772fc?auto=format&fit=crop&w=800&q=85"},
    {id:"shawarma-kilo",name:"Шаурма 1 кг",category:"shawarma",categoryName:"Шаурма от шефа",price:900,unit:"1 кг",desc:"Большая порция для серьёзного аппетита.",image:"https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=800&q=85"},
    {id:"shawarma-chicken",name:"Шаурма классическая с курицей",category:"shawarma",categoryName:"Шаурма от шефа",price:500,unit:"500 г",desc:"Классическая шаурма с курицей.",image:"https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&w=800&q=85"},
    {id:"shawarma-shrimp",name:"Шаурма с креветками Том Ям",category:"shawarma",categoryName:"Шаурма от шефа",price:600,unit:"400 г",desc:"Креветки и соус Том Ям.",tag:"Только у нас",image:"https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=800&q=85"},
    {id:"cola",name:"Кока-Кола классик",category:"drinks",categoryName:"Напитки",price:300,unit:"1 000 мл",desc:"Знакомая классика.",image:"https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=800&q=85"},
    {id:"palpi",name:"Палпи ананас & манго",category:"drinks",categoryName:"Напитки",price:200,unit:"450 мл",desc:"Фруктовый напиток.",image:"https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=800&q=85"},
    {id:"chocolate-cheesecake",name:"Чизкейк шоколадный",category:"desserts",categoryName:"Десерты",price:350,unit:"150 г",desc:"Нежный шоколадный десерт.",image:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=85"},
    {id:"fries",name:"Картофель фри",category:"snacks",categoryName:"Закуски",price:250,unit:"150 г",desc:"Золотистый картофель фри.",image:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=85"},
    {id:"strawberry-syrup",name:"Сироп к айс кофе: клубника",category:"drinks-special",categoryName:"Фирменные напитки",price:50,unit:"30 мл",desc:"Добавка к айс кофе.",image:""},
    {id:"hazelnut-syrup",name:"Сироп к айс кофе: лесной орех",category:"drinks-special",categoryName:"Фирменные напитки",price:50,unit:"30 мл",desc:"Добавка к айс кофе.",image:""}
  ];

  const grid = document.getElementById("menuGrid");
  const tabs = document.getElementById("categoryTabs");
  const search = document.getElementById("menuSearch");
  const resultsLabel = document.getElementById("resultsLabel");
  const cart = new Map();
  let activeCategory = "all";
  let toastTimer;

  const money = n => `${n.toLocaleString("ru-RU")} ₽`;
  const escapeHtml = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

  function renderProducts() {
    const query = search.value.trim().toLocaleLowerCase("ru");
    const filtered = products.filter(p => (activeCategory === "all" || p.category === activeCategory) &&
      `${p.name} ${p.categoryName} ${p.desc}`.toLocaleLowerCase("ru").includes(query));
    resultsLabel.textContent = `${activeCategory === "all" ? "ВСЯ ГАЛАКТИКА" : "ВЫБРАННАЯ КАТЕГОРИЯ"} · ${filtered.length} ПОЗИЦИЙ`;
    if (!filtered.length) {
      grid.innerHTML = '<div class="no-results">По этому запросу ничего не найдено. Попробуй другое название.</div>';
      return;
    }
    grid.innerHTML = filtered.map(p => `
      <article class="menu-card">
        <div class="menu-photo">
          ${p.image ? `<img src="${p.image}" alt="${escapeHtml(p.name)}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.hidden=false">` : ""}
          <div class="photo-placeholder" ${p.image ? "hidden" : ""}>✦</div>
          ${p.tag ? `<span class="menu-tag">${escapeHtml(p.tag)}</span>` : ""}
        </div>
        <div class="menu-info">
          <div class="menu-category">${escapeHtml(p.categoryName)}</div>
          <h3>${escapeHtml(p.name)}</h3>
          <p class="menu-description">${escapeHtml(p.desc)}</p>
          <div class="menu-bottom"><div class="menu-price">${money(p.price)} <small>· ${escapeHtml(p.unit)}</small></div>
          <button class="add-button" data-add="${p.id}" aria-label="Добавить ${escapeHtml(p.name)} в корзину">+</button></div>
        </div>
      </article>`).join("");
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  function addToCart(id) {
    const item = products.find(p => p.id === id);
    if (!item) return;
    const current = cart.get(id) || {product:item, quantity:0};
    current.quantity++;
    cart.set(id,current);
    renderCart();
    showToast(`${item.name} добавлен в корзину`);
  }

  function changeQuantity(id, delta) {
    const entry = cart.get(id);
    if (!entry) return;
    entry.quantity += delta;
    if (entry.quantity <= 0) cart.delete(id);
    renderCart();
  }

  function renderCart() {
    const totalCount = [...cart.values()].reduce((s,x)=>s+x.quantity,0);
    const total = [...cart.values()].reduce((s,x)=>s+x.quantity*x.product.price,0);
    document.getElementById("cartCount").textContent = totalCount;
    document.getElementById("drawerCount").textContent = `(${totalCount})`;
    document.getElementById("cartTotal").textContent = money(total);
    const holder = document.getElementById("cartItems");
    if (!cart.size) {
      holder.innerHTML = '<div class="empty-cart"><span>✧</span><b>Пока пусто</b><p>Добавь что-нибудь вкусное из меню.</p></div>';
      return;
    }
    holder.innerHTML = [...cart.entries()].map(([id,e]) => `
      <div class="cart-item"><div><div class="cart-item-name">${escapeHtml(e.product.name)}</div><div class="cart-item-price">${money(e.product.price * e.quantity)}</div></div>
      <div class="quantity"><button data-quantity="${id}" data-delta="-1" aria-label="Уменьшить количество">−</button><span>${e.quantity}</span><button data-quantity="${id}" data-delta="1" aria-label="Увеличить количество">+</button></div></div>`).join("");
  }

  function openCart() {
    document.getElementById("cartOverlay").classList.add("show");
    document.getElementById("cartDrawer").classList.add("show");
    document.getElementById("cartDrawer").setAttribute("aria-hidden","false");
    document.body.classList.add("locked");
  }
  function closeCart() {
    document.getElementById("cartOverlay").classList.remove("show");
    document.getElementById("cartDrawer").classList.remove("show");
    document.getElementById("cartDrawer").setAttribute("aria-hidden","true");
    if (!document.getElementById("orderModal").classList.contains("show")) document.body.classList.remove("locked");
  }
  function openModal(title, comment) {
    document.getElementById("modalTitle").textContent = title;
    document.querySelector('#orderForm [name="comment"]').value = comment || "";
    document.getElementById("formSuccess").hidden = true;
    document.getElementById("orderForm").hidden = false;
    document.getElementById("orderModal").classList.add("show");
    document.body.classList.add("locked");
  }
  function closeModal() {
    document.getElementById("orderModal").classList.remove("show");
    if (!document.getElementById("cartDrawer").classList.contains("show")) document.body.classList.remove("locked");
  }

  tabs.addEventListener("click", e => {
    const button = e.target.closest("[data-category]");
    if (!button) return;
    activeCategory = button.dataset.category;
    tabs.querySelectorAll(".tab").forEach(t => {
      const active = t === button;
      t.classList.toggle("active",active);
      t.setAttribute("aria-selected",String(active));
    });
    renderProducts();
  });
  search.addEventListener("input",renderProducts);
  grid.addEventListener("click",e => {
    const button = e.target.closest("[data-add]");
    if (button) addToCart(button.dataset.add);
  });
  document.getElementById("cartItems").addEventListener("click",e => {
    const button = e.target.closest("[data-quantity]");
    if (button) changeQuantity(button.dataset.quantity,Number(button.dataset.delta));
  });
  document.getElementById("openCart").addEventListener("click",openCart);
  document.getElementById("closeCart").addEventListener("click",closeCart);
  document.getElementById("cartOverlay").addEventListener("click",closeCart);
  document.getElementById("checkoutButton").addEventListener("click",() => {
    if (!cart.size) { showToast("Сначала добавь товары в корзину"); return; }
    const summary = [...cart.values()].map(e=>`${e.product.name} × ${e.quantity}`).join(", ");
    closeCart();
    openModal("Оформить заказ",summary);
  });
  document.querySelectorAll(".party-order").forEach(button => button.addEventListener("click",() => {
    openModal(`Пакет «${button.dataset.package}»`, `Интересует пакет «${button.dataset.package}» от ${money(Number(button.dataset.price))}. Хочу обсудить дату и количество гостей.`);
  }));
  document.getElementById("closeModal").addEventListener("click",closeModal);
  document.getElementById("orderModal").addEventListener("click",e => { if(e.target.id==="orderModal") closeModal(); });
  document.getElementById("orderForm").addEventListener("submit",e => {
    e.preventDefault();
    document.getElementById("orderForm").hidden = true;
    document.getElementById("formSuccess").hidden = false;
  });
  document.getElementById("burgerMenu").addEventListener("click",() => {
    const nav = document.querySelector(".nav");
    const opened = nav.classList.toggle("open");
    document.getElementById("burgerMenu").setAttribute("aria-expanded",String(opened));
  });
  document.querySelectorAll(".nav a").forEach(a => a.addEventListener("click",() => {
    document.querySelector(".nav").classList.remove("open");
    document.getElementById("burgerMenu").setAttribute("aria-expanded","false");
  }));
  document.addEventListener("keydown",e => { if(e.key==="Escape"){closeCart();closeModal();} });
  document.getElementById("year").textContent = new Date().getFullYear();

  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}
    }),{threshold:.12});
    document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach(el=>el.classList.add("visible"));
  }

  renderProducts();
})();