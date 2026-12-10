/* ==========================================================
   Aero Store — SPA em JavaScript puro (ES6+)
   Organização em módulos (IIFE), cada um com uma responsabilidade:
     1. Config      → constantes da loja
     2. Products    → dados mockados
     3. Utils       → helpers (preço, busca, acessibilidade)
     4. Art         → ilustrações SVG dos produtos
     5. CartStore   → estado do carrinho + localStorage
     6. Header      → contador do carrinho na barra
     7. Catalog     → filtro, busca e grid de produtos
     8. CartView    → lista do carrinho e resumo do pedido
     9. Checkout    → modal de confirmação
    10. Router      → alternância entre as telas (#/home, #/produtos, #/carrinho)
   ========================================================== */

(() => {
  'use strict';

  /* ---------- 1. Config ---------- */
  const Config = Object.freeze({
    storageKey: 'aero-store:cart:v1',
    freeShippingMin: 299,
    shippingFee: 19.9,
    maxQty: 99,
    feedbackMs: 1400,
    locale: 'pt-BR',
    currency: 'BRL',
    siteName: 'Jundo | 純度',
  });

  /* ---------- 2. Products (dados mockados) ---------- */
  const PRODUCTS = [
    { id: 'p1', name: 'Fones Aero Pro',      category: 'Tech',       price: 489.9, art: 'headphones', description: 'Cancelamento de ruído e som cristalino.' },
    { id: 'p2', name: 'Smartwatch Aqua',     category: 'Tech',       price: 899.0, art: 'watch',      description: 'Tela brilhante e bateria para a semana.' },
    { id: 'p3', name: 'Caixa de Som Bolha',  category: 'Tech',       price: 349.9, art: 'speaker',    description: 'Som 360° à prova d’água.' },
    { id: 'p4', name: 'Garrafa Cristal 600 ml', category: 'Lifestyle', price: 89.9, art: 'bottle',     description: 'Vidro borossilicato com tampa de silicone.' },
    { id: 'p5', name: 'Planta Brisa',        category: 'Lifestyle',  price: 129.9, art: 'plant',      description: 'Vaso de cerâmica com planta de fácil cuidado.' },
    { id: 'p6', name: 'Mochila Horizonte',   category: 'Acessórios', price: 259.9, art: 'backpack',   description: 'Leve, resistente e com bolso para notebook.' },
    { id: 'p7', name: 'Óculos Lagoa',        category: 'Acessórios', price: 199.0, art: 'sunglasses', description: 'Lentes com proteção UV400.' },
    { id: 'p8', name: 'Carregador Orb',      category: 'Acessórios', price: 149.9, art: 'charger',    description: 'Carregamento sem fio rápido, base compacta.' },
  ];

  /* ---------- 3. Utils ---------- */
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const currencyFormatter = new Intl.NumberFormat(Config.locale, { style: 'currency', currency: Config.currency });
  const formatPrice = (value) => currencyFormatter.format(value);
  const roundMoney = (value) => Math.round(value * 100) / 100;

  const normalize = (text) =>
    String(text).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

  const escapeHTML = (text) =>
    String(text).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

  const findProduct = (id) => PRODUCTS.find((p) => p.id === id);

  const announcer = $('#announcer');
  const announce = (message) => {
    if (!announcer) return;
    announcer.textContent = '';
    window.setTimeout(() => { announcer.textContent = message; }, 40);
  };

  /* ---------- 4. Art (ilustrações SVG) ---------- */
  const Art = (() => {
    const shadow = '<ellipse cx="60" cy="113" rx="34" ry="4.5" fill="#0B2A3C" opacity=".09"/>';

    const shapes = {
      headphones: `
        <path d="M26 72V60a34 34 0 0 1 68 0v12" fill="none" stroke="url(#gSilver)" stroke-width="8" stroke-linecap="round"/>
        <rect x="16" y="66" width="24" height="38" rx="12" fill="url(#gAqua)"/>
        <rect x="80" y="66" width="24" height="38" rx="12" fill="url(#gAqua)"/>
        <rect x="20" y="70" width="10" height="15" rx="5" fill="#fff" opacity=".55"/>
        <rect x="84" y="70" width="10" height="15" rx="5" fill="#fff" opacity=".55"/>
        <circle cx="28" cy="94" r="3" fill="url(#gLime)"/>`,
      watch: `
        <rect x="42" y="6" width="36" height="32" rx="8" fill="url(#gSilver)"/>
        <rect x="42" y="82" width="36" height="32" rx="8" fill="url(#gSilver)"/>
        <rect x="28" y="28" width="64" height="64" rx="18" fill="url(#gAqua)"/>
        <rect x="92" y="53" width="5" height="12" rx="2.5" fill="url(#gSilver)"/>
        <rect x="34" y="34" width="52" height="52" rx="13" fill="#F4F8FB"/>
        <path d="M60 46v15l10 6" stroke="#0B2A3C" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        <circle cx="60" cy="61" r="3.5" fill="url(#gLime)"/>
        <rect x="37" y="37" width="46" height="14" rx="7" fill="#fff" opacity=".6"/>`,
      speaker: `
        <rect x="30" y="20" width="60" height="86" rx="26" fill="url(#gAqua)"/>
        <rect x="30" y="58" width="60" height="14" fill="url(#gLime)"/>
        <circle cx="60" cy="40" r="10" fill="#fff" opacity=".9"/>
        <circle cx="60" cy="88" r="11" fill="#fff" opacity=".9"/>
        <circle cx="60" cy="40" r="4.5" fill="#0086bf"/>
        <circle cx="60" cy="88" r="5" fill="#0086bf"/>
        <rect x="36" y="25" width="12" height="20" rx="6" fill="#fff" opacity=".35"/>`,
      bottle: `
        <rect x="47" y="6" width="26" height="15" rx="5" fill="url(#gLime)"/>
        <path d="M50 21h20v9c0 6 12 10 12 24v46a10 10 0 0 1-10 10H48a10 10 0 0 1-10-10V54c0-14 12-18 12-24z" fill="url(#gGlass)" stroke="#00A8E8" stroke-width="2.5"/>
        <path d="M40.5 72h39v28a8 8 0 0 1-8 8h-23a8 8 0 0 1-8-8z" fill="url(#gAqua)" opacity=".85"/>
        <rect x="45" y="38" width="6" height="42" rx="3" fill="#fff" opacity=".75"/>`,
      plant: `
        <path d="M60 74V46" stroke="#3e9a22" stroke-width="4" stroke-linecap="round"/>
        <ellipse cx="42" cy="50" rx="15" ry="8" transform="rotate(-35 42 50)" fill="url(#gLime)"/>
        <ellipse cx="78" cy="44" rx="15" ry="8" transform="rotate(35 78 44)" fill="url(#gLime)"/>
        <ellipse cx="60" cy="28" rx="8.5" ry="16" fill="url(#gLime)"/>
        <path d="M36 80h48l-6 26a7 7 0 0 1-6.8 5.5H48.8A7 7 0 0 1 42 106z" fill="url(#gAqua)"/>
        <rect x="31" y="72" width="58" height="13" rx="6.5" fill="url(#gSilver)"/>
        <rect x="46" y="90" width="7" height="16" rx="3.5" fill="#fff" opacity=".45"/>`,
      backpack: `
        <path d="M44 28a16 16 0 0 1 32 0" fill="none" stroke="url(#gSilver)" stroke-width="6" stroke-linecap="round"/>
        <rect x="24" y="26" width="72" height="84" rx="26" fill="url(#gAqua)"/>
        <rect x="38" y="64" width="44" height="32" rx="12" fill="url(#gLime)"/>
        <path d="M44 76h32" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".75"/>
        <rect x="38" y="36" width="44" height="14" rx="7" fill="#fff" opacity=".45"/>`,
      sunglasses: `
        <g transform="translate(0 -2)">
          <path d="M10 56h100" stroke="#0B2A3C" stroke-width="5" stroke-linecap="round"/>
          <rect x="12" y="52" width="44" height="36" rx="17" fill="url(#gLens)" stroke="#0B2A3C" stroke-width="4"/>
          <rect x="64" y="52" width="44" height="36" rx="17" fill="url(#gLens)" stroke="#0B2A3C" stroke-width="4"/>
          <path d="M56 62q4-5 8 0" stroke="#0B2A3C" stroke-width="4" fill="none" stroke-linecap="round"/>
          <ellipse cx="29" cy="64" rx="9" ry="4.5" fill="#fff" opacity=".5" transform="rotate(-20 29 64)"/>
          <ellipse cx="81" cy="64" rx="9" ry="4.5" fill="#fff" opacity=".5" transform="rotate(-20 81 64)"/>
        </g>`,
      charger: `
        <circle cx="60" cy="60" r="42" fill="url(#gSilver)"/>
        <circle cx="60" cy="60" r="32" fill="url(#gAqua)"/>
        <circle cx="60" cy="60" r="20" fill="none" stroke="#fff" stroke-width="3" opacity=".85"/>
        <path d="M65 45 53 64h9l-4 13 14-19h-9z" fill="#fff"/>
        <ellipse cx="46" cy="38" rx="17" ry="8" fill="#fff" opacity=".35" transform="rotate(-25 46 38)"/>
        <circle cx="94" cy="92" r="5" fill="url(#gLime)"/>`,
      bag: `
        <path d="M42 42a18 18 0 0 1 36 0" fill="none" stroke="url(#gSilver)" stroke-width="6" stroke-linecap="round"/>
        <path d="M20 40h80l-6 66a8 8 0 0 1-8 7H34a8 8 0 0 1-8-7z" fill="url(#gAqua)"/>
        <rect x="30" y="46" width="60" height="14" rx="7" fill="#fff" opacity=".4"/>
        <circle cx="60" cy="82" r="13" fill="url(#gLime)"/>
        <circle cx="55" cy="77" r="4" fill="#fff" opacity=".65"/>`,
    };

    const render = (key) =>
      shapes[key]
        ? `<svg class="art" viewBox="0 0 120 120" aria-hidden="true" focusable="false">${shadow}${shapes[key]}</svg>`
        : '';

    return { render };
  })();

  /* ---------- 5. CartStore (estado + localStorage) ---------- */
  const CartStore = (() => {
    let items = load(); // [{ id, qty }]
    const listeners = new Set();

    function load() {
      try {
        const parsed = JSON.parse(localStorage.getItem(Config.storageKey));
        if (!Array.isArray(parsed)) return [];
        return parsed
          .filter((it) => it && findProduct(it.id) && Number.isInteger(it.qty) && it.qty > 0)
          .map((it) => ({ id: it.id, qty: Math.min(it.qty, Config.maxQty) }));
      } catch {
        return [];
      }
    }

    function persist() {
      try {
        localStorage.setItem(Config.storageKey, JSON.stringify(items));
      } catch {
        /* armazenamento indisponível: o carrinho segue funcionando só em memória */
      }
    }

    function emit() {
      persist();
      listeners.forEach((fn) => fn());
    }

    const subscribe = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };

    function add(id) {
      if (!findProduct(id)) return;
      const line = items.find((it) => it.id === id);
      if (line) line.qty = Math.min(line.qty + 1, Config.maxQty);
      else items.push({ id, qty: 1 });
      emit();
    }

    function setQty(id, qty) {
      const line = items.find((it) => it.id === id);
      if (!line) return;
      if (qty <= 0) return remove(id);
      line.qty = Math.min(qty, Config.maxQty);
      emit();
    }

    function remove(id) {
      items = items.filter((it) => it.id !== id);
      emit();
    }

    function clear() {
      items = [];
      emit();
    }

    /* Itens com os dados completos do produto e o total da linha. */
    const detailed = () =>
      items.map((it) => {
        const product = findProduct(it.id);
        return { ...product, qty: it.qty, lineTotal: roundMoney(product.price * it.qty) };
      });

    function totals() {
      const lines = detailed();
      const count = lines.reduce((sum, l) => sum + l.qty, 0);
      const subtotal = roundMoney(lines.reduce((sum, l) => sum + l.lineTotal, 0));
      const freeShipping = subtotal >= Config.freeShippingMin;
      const shipping = count > 0 && !freeShipping ? Config.shippingFee : 0;
      return {
        count,
        subtotal,
        shipping,
        freeShipping,
        total: roundMoney(subtotal + shipping),
        remaining: roundMoney(Math.max(0, Config.freeShippingMin - subtotal)),
        progress: Math.min(1, subtotal / Config.freeShippingMin),
      };
    }

    return { add, setQty, remove, clear, detailed, totals, subscribe };
  })();

  /* ---------- 6. Header (contador do carrinho) ---------- */
  const Header = (() => {
    const badges = $$('[data-cart-count]');
    const srLabels = $$('[data-cart-sr]');
    let lastCount = CartStore.totals().count;

    function update() {
      const { count } = CartStore.totals();
      badges.forEach((badge) => {
        badge.textContent = count > 99 ? '99+' : String(count);
        badge.hidden = count === 0;
        if (count > lastCount) {
          badge.classList.remove('is-bump');
          void badge.offsetWidth; // reinicia a animação
          badge.classList.add('is-bump');
        }
      });
      srLabels.forEach((el) => { el.textContent = count ? `, ${plural(count, 'item', 'itens')} no carrinho` : ''; });
      lastCount = count;
    }

    function init() {
      CartStore.subscribe(update);
      update();
    }

    return { init };
  })();

  /* ---------- 7. Catalog (filtro + busca + grid) ---------- */
  const Catalog = (() => {
    const grid = $('#product-grid');
    const emptyBox = $('#catalog-empty');
    const counter = $('#results-count');
    const searchInput = $('#search-input');
    const chips = $$('[data-filter]');
    const state = { category: 'Todos', query: '' };
    const timers = new WeakMap();

    const cardTemplate = (p) => `
      <article class="product glass">
        <div class="product__media">${Art.render(p.art)}</div>
        <div class="product__body">
          <span class="tag">${escapeHTML(p.category)}</span>
          <h3 class="product__name">${escapeHTML(p.name)}</h3>
          <p class="product__desc">${escapeHTML(p.description)}</p>
          <p class="product__price">${formatPrice(p.price)}</p>
          <button type="button" class="btn btn--glossy btn--lg" data-add="${p.id}">
            <span class="btn__label">Adicionar ao Carrinho</span>
          </button>
        </div>
      </article>`;

    function filtered() {
      const query = normalize(state.query.trim());
      return PRODUCTS.filter((p) => {
        const inCategory = state.category === 'Todos' || p.category === state.category;
        const inQuery = !query || normalize(`${p.name} ${p.category} ${p.description}`).includes(query);
        return inCategory && inQuery;
      });
    }

    function render() {
      const list = filtered();
      grid.innerHTML = list.map(cardTemplate).join('');
      grid.hidden = list.length === 0;
      emptyBox.hidden = list.length > 0;
      counter.textContent = list.length
        ? `${plural(list.length, 'produto', 'produtos')}${state.category !== 'Todos' ? ` em ${state.category}` : ''}`
        : '';
    }

    function paintChips() {
      chips.forEach((chip) => {
        const active = chip.dataset.filter === state.category;
        chip.classList.toggle('is-active', active);
        chip.setAttribute('aria-pressed', String(active));
      });
    }

    function setCategory(category) {
      state.category = category;
      paintChips();
      render();
    }

    /* Usado pela Home: abre o catálogo já filtrado e limpa a busca. */
    function showCategory(category) {
      state.query = '';
      searchInput.value = '';
      setCategory(category);
    }

    function flashAdded(button) {
      const label = $('.btn__label', button);
      button.classList.add('is-added');
      label.textContent = 'Adicionado ✓';
      window.clearTimeout(timers.get(button));
      timers.set(button, window.setTimeout(() => {
        button.classList.remove('is-added');
        label.textContent = 'Adicionar ao Carrinho';
      }, Config.feedbackMs));
    }

    function init() {
      chips.forEach((chip) => chip.addEventListener('click', () => setCategory(chip.dataset.filter)));

      searchInput.addEventListener('input', () => {
        state.query = searchInput.value;
        render();
      });

      $('#clear-filters').addEventListener('click', () => {
        showCategory('Todos');
        searchInput.focus();
      });

      grid.addEventListener('click', (event) => {
        const button = event.target.closest('[data-add]');
        if (!button) return;
        const product = findProduct(button.dataset.add);
        CartStore.add(product.id);
        flashAdded(button);
        announce(`${product.name} adicionado ao carrinho.`);
      });

      render();
    }

    return { init, showCategory };
  })();

  /* ---------- 8. CartView (lista + resumo) ---------- */
  const CartView = (() => {
    const list = $('#cart-list');
    const layout = $('#cart-layout');
    const emptyBox = $('#cart-empty');
    const lead = $('#cart-lead');
    const heading = $('[data-view="carrinho"] h1');
    const els = {
      subtotal: $('#sum-subtotal'),
      shipping: $('#sum-shipping'),
      total: $('#sum-total'),
      bar: $('#ship-bar'),
      note: $('#ship-note'),
    };
    let pendingFocus = null;

    const itemTemplate = (it) => `
      <li class="cart-item glass">
        <div class="cart-item__thumb">${Art.render(it.art)}</div>
        <div class="cart-item__info">
          <h3 class="cart-item__name">${escapeHTML(it.name)}</h3>
          <p class="cart-item__meta">${escapeHTML(it.category)} · ${formatPrice(it.price)} cada</p>
          <button type="button" class="link-btn" data-action="remove" data-id="${it.id}" aria-label="Remover ${escapeHTML(it.name)} do carrinho">Remover</button>
        </div>
        <div class="qty" role="group" aria-label="Quantidade de ${escapeHTML(it.name)}">
          <button type="button" class="qty__btn" data-action="dec" data-id="${it.id}" aria-label="Diminuir quantidade" ${it.qty <= 1 ? 'disabled' : ''}>−</button>
          <output class="qty__value" aria-label="Quantidade">${it.qty}</output>
          <button type="button" class="qty__btn" data-action="inc" data-id="${it.id}" aria-label="Aumentar quantidade" ${it.qty >= Config.maxQty ? 'disabled' : ''}>+</button>
        </div>
        <p class="cart-item__total">${formatPrice(it.lineTotal)}</p>
      </li>`;

    function render() {
      const items = CartStore.detailed();
      const t = CartStore.totals();
      const hasItems = items.length > 0;

      layout.hidden = !hasItems;
      emptyBox.hidden = hasItems;
      lead.textContent = hasItems
        ? `${plural(t.count, 'item', 'itens')} no carrinho. Revise antes de finalizar.`
        : 'Nada por aqui ainda.';

      list.innerHTML = items.map(itemTemplate).join('');

      els.subtotal.textContent = formatPrice(t.subtotal);
      els.shipping.textContent = !hasItems ? '—' : t.freeShipping ? 'Grátis' : formatPrice(t.shipping);
      els.shipping.classList.toggle('is-free', hasItems && t.freeShipping);
      els.total.textContent = formatPrice(t.total);
      els.bar.style.width = `${Math.round(t.progress * 100)}%`;
      els.note.textContent = !hasItems
        ? ''
        : t.freeShipping
          ? 'Você ganhou frete grátis!'
          : `Faltam ${formatPrice(t.remaining)} para ganhar frete grátis.`;

      restoreFocus();
    }

    /** Depois de re-renderizar a lista, devolve o foco ao botão que o usuário estava usando. */
    function restoreFocus() {
      if (!pendingFocus) return;
      const { id, action } = pendingFocus;
      pendingFocus = null;
      if (action === 'remove') { heading.focus({ preventScroll: true }); return; }
      const target = $(`[data-id="${id}"][data-action="${action}"]:not(:disabled)`, list)
        || $(`[data-id="${id}"][data-action="inc"]`, list);
      if (target) target.focus({ preventScroll: true });
    }

    function init() {
      list.addEventListener('click', (event) => {
        const button = event.target.closest('[data-action]');
        if (!button) return;
        const { id, action } = button.dataset;
        const line = CartStore.detailed().find((it) => it.id === id);
        if (!line) return;

        pendingFocus = { id, action };
        if (action === 'inc') CartStore.setQty(id, line.qty + 1);
        if (action === 'dec') CartStore.setQty(id, line.qty - 1);
        if (action === 'remove') {
          CartStore.remove(id);
          announce(`${line.name} removido do carrinho.`);
        }
      });

      $('#checkout-btn').addEventListener('click', () => Checkout.open());

      CartStore.subscribe(render);
      render();
    }

    return { init };
  })();

  /* ---------- 9. Checkout (modal) ---------- */
  const Checkout = (() => {
    const dialog = $('#order-dialog');
    const fields = {
      number: $('#order-number'),
      items: $('#order-items'),
      total: $('#order-total'),
    };

    const orderNumber = () => `AERO-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    function open() {
      const t = CartStore.totals();
      if (!t.count) return;

      fields.number.textContent = orderNumber();
      fields.items.textContent = plural(t.count, 'item', 'itens');
      fields.total.textContent = formatPrice(t.total);

      CartStore.clear(); // pedido feito: esvazia o carrinho

      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    }

    function init() {
      // fecha ao clicar fora do conteúdo
      dialog.addEventListener('click', (event) => {
        if (event.target === dialog) dialog.close();
      });
      // ao fechar (botão, Esc ou clique fora), volta para o catálogo
      dialog.addEventListener('close', () => { window.location.hash = '#/produtos'; });
    }

    return { init, open };
  })();

  /* ---------- 10. Router (SPA por hash) ---------- */
  const Router = (() => {
    const titles = { home: 'Home', produtos: 'Produtos', carrinho: 'Carrinho' };
    const views = $$('[data-view]');
    const links = $$('[data-route]');
    const main = $('#main');
    let active = null;

    const readHash = () => window.location.hash.replace(/^#\/?/, '');

    function show(name, { moveFocus = true } = {}) {
      if (name === active) return;
      active = name;

      views.forEach((view) => {
        const isActive = view.dataset.view === name;
        view.hidden = !isActive;
        view.classList.toggle('is-active', isActive);
      });

      links.forEach((link) => {
        if (link.dataset.route === name) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
      });

      document.title = `${titles[name]} · ${Config.siteName}`;
      window.scrollTo(0, 0);

      if (moveFocus) {
        const heading = $(`[data-view="${name}"] h1`);
        if (heading) {
          heading.setAttribute('tabindex', '-1');
          heading.focus({ preventScroll: true });
        }
      }
    }

    function onHashChange() {
      const name = readHash();
      if (titles[name]) show(name);
      else if (!active) show('home', { moveFocus: false }); // hash desconhecida só no primeiro carregamento
      // (outras hashes, como o link "Pular para o conteúdo" #main, são ignoradas)
    }

    function init() {
      window.addEventListener('hashchange', onHashChange);
      const name = readHash();
      if (!titles[name]) window.history.replaceState(null, '', '#/home');
      show(titles[name] ? name : 'home', { moveFocus: false });

      // Cards da Home: abrem o catálogo já filtrado
      $$('[data-category]').forEach((link) =>
        link.addEventListener('click', () => Catalog.showCategory(link.dataset.category))
      );
    }

    return { init };
  })();

  /* ---------- Boot ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    $$('[data-art]').forEach((el) => { el.innerHTML = Art.render(el.dataset.art); });

    Header.init();
    Catalog.init();
    CartView.init();
    Checkout.init();
    Router.init();
  });
})();
