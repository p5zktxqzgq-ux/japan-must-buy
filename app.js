(function () {
  const { DEFAULT_RATE, RATING_TIERS, CATEGORIES, PRODUCTS } = window.JAPAN_CATALOG;
  const STORAGE_KEY = 'jp_mustbuy_state_v1';
  const TAX_FREE_JPY = 5000;

  const DEFAULT_LISTS = [
    { id: 'list-main', name: '我的必買清單', isDefault: true },
    { id: 'list-friends', name: '幫朋友代購', isDefault: false },
    { id: 'list-drugstore', name: '藥妝掃貨清單', isDefault: false },
  ];

  // ===== Helpers =====
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function fmtJpy(n) {
    return `¥${Math.round(Number(n) || 0).toLocaleString('en-US')}`;
  }

  function fmtTwd(jpy) {
    return `NT$${Math.round((Number(jpy) || 0) * state.rate).toLocaleString('en-US')}`;
  }

  function starsHtml(rating) {
    const r = Math.max(1, Math.min(5, Math.round(Number(rating) || 3)));
    return `<span class="stars-icons" aria-label="推薦指數 ${r} / 5 顆星">${'<span class="star-glyph">★</span>'.repeat(r)}${'<span class="star-glyph empty">★</span>'.repeat(5 - r)}</span>`;
  }

  function heartSvg(filled) {
    if (filled) {
      return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21s-7.2-4.6-9.5-9C.7 8.4 2.7 4.5 6.8 4.5c2.2 0 3.9 1.1 5.2 2.9 1.3-1.8 3-2.9 5.2-2.9 4.1 0 6.1 3.9 4.3 7.5-2.3 4.4-9.5 9-9.5 9z"/></svg>';
    }
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7.2-4.6-9.5-9C.7 8.4 2.7 4.5 6.8 4.5c2.2 0 3.9 1.1 5.2 2.9 1.3-1.8 3-2.9 5.2-2.9 4.1 0 6.1 3.9 4.3 7.5-2.3 4.4-9.5 9-9.5 9z"/></svg>';
  }

  const CAT_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));
  const SUB_MAP = {};
  CATEGORIES.forEach((c) => {
    SUB_MAP[c.id] = Object.fromEntries(c.subcategories.map((s) => [s.id, s]));
  });
  const LEGACY_KONBINI_SUBS = new Set(['seven', 'lawson', 'familymart', 'konbini_all']);

  function getCategory(catId) {
    return CAT_MAP[catId] || CATEGORIES[0];
  }

  function getSubcategory(catId, subId) {
    const map = SUB_MAP[catId];
    if (map && map[subId]) return map[subId];
    const cat = getCategory(catId);
    return cat.subcategories[0];
  }

  function getListById(id) {
    return state.lists.find((l) => l.id === id);
  }

  function getUnitPrice(product) {
    const fav = state.favorites[product.id];
    const idx = fav && Number.isInteger(fav.selectedVariantIdx) ? fav.selectedVariantIdx : 0;
    if (Array.isArray(product.variants) && product.variants[idx]) {
      return Number(product.variants[idx].priceJpy) || product.priceJpy;
    }
    return Number(product.priceJpy) || 0;
  }

  function getVariantLabel(product) {
    const fav = state.favorites[product.id];
    if (!fav || !Array.isArray(product.variants) || !product.variants.length) return '';
    const idx = Number.isInteger(fav.selectedVariantIdx) ? fav.selectedVariantIdx : 0;
    return product.variants[idx] ? product.variants[idx].label : '';
  }

  function isFavorited(productId) {
    const fav = state.favorites[productId];
    return !!(fav && Array.isArray(fav.listIds) && fav.listIds.length > 0);
  }

  // ===== State =====
  function defaultState() {
    return {
      rate: DEFAULT_RATE,
      lists: DEFAULT_LISTS.map((l) => ({ ...l })),
      defaultListId: DEFAULT_LISTS[0].id,
      favorites: {}, // { [productId]: { listIds: [], qty: 1, bought: false, selectedVariantIdx: 0 } }
      customProducts: [],
      productOverrides: {},
      deletedIds: [],
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const base = defaultState();
      const lists = Array.isArray(parsed.lists) && parsed.lists.length ? parsed.lists : base.lists;
      const defaultListId = lists.some((l) => l.id === parsed.defaultListId) ? parsed.defaultListId : lists[0].id;
      return {
        rate: Number(parsed.rate) > 0 ? Number(parsed.rate) : DEFAULT_RATE,
        lists,
        defaultListId,
        favorites: parsed.favorites && typeof parsed.favorites === 'object' ? parsed.favorites : {},
        customProducts: Array.isArray(parsed.customProducts) ? parsed.customProducts : [],
        productOverrides: parsed.productOverrides && typeof parsed.productOverrides === 'object' ? parsed.productOverrides : {},
        deletedIds: Array.isArray(parsed.deletedIds) ? parsed.deletedIds : [],
      };
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    allProductsCache = null;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      refreshBackupJson();
    } catch (e) {
      console.warn('localStorage save failed', e);
    }
  }

  let state = loadState();
  let allProductsCache = null;

  const PAGE_SIZE = 60;

  const ui = {
    category: 'all',
    subcategory: 'all',
    detailcat: 'all',
    brand: 'all',
    rating: 'all',
    search: '',
    scope: 'all', // all | fav | unbought | bought
    sort: 'rating', // rating | category | brand | price_asc | price_desc
    visibleLimit: PAGE_SIZE,
    activeDrawerList: 'all', // 'all' or list.id
    detailProductId: null,
    editingProductId: null,
    formRating: 4,
    assignProductId: null,
    filteredIds: [],
  };

  // ===== Catalog helpers =====
  function normalizeProduct(p) {
    const cat = p.category;
    const sub = (cat === 'konbini' && LEGACY_KONBINI_SUBS.has(p.subcategory)) ? 'kb_snacks' : p.subcategory;
    const catObj = getCategory(cat);
    const subObj = getSubcategory(cat, sub);
    const out = (sub !== p.subcategory) ? { ...p, subcategory: sub } : p;
    const tx = window.JAPAN_TAXONOMY;
    const detailId = tx ? tx.classify(out) : '';
    const detailObj = (tx && detailId) ? tx.getDetailObj(cat, sub, detailId) : null;
    out._detail = detailId;
    out._detailName = detailObj ? detailObj.name : '';
    out._q = [out.name, out.jpName, out.brand, catObj.name, subObj.name, out._detailName, out.whereToBuy, out.description].join(' ').toLowerCase();
    return out;
  }

  function getAllProducts() {
    if (allProductsCache) return allProductsCache;
    const deleted = new Set(state.deletedIds);
    const merged = PRODUCTS.filter((p) => !deleted.has(p.id)).map((p) => {
      const ov = state.productOverrides[p.id];
      return normalizeProduct(ov ? { ...p, ...ov } : p);
    });
    const custom = state.customProducts.filter((p) => !deleted.has(p.id)).map(normalizeProduct);
    allProductsCache = [...merged, ...custom];
    return allProductsCache;
  }

  function findProduct(id) {
    return getAllProducts().find((p) => p.id === id) || null;
  }

  function matchesScope(p) {
    const fav = isFavorited(p.id);
    const bought = !!(state.favorites[p.id] && state.favorites[p.id].bought);
    if (ui.scope === 'friend') return !!p.friendPick;
    if (ui.scope === 'fav') return fav;
    if (ui.scope === 'unbought') return fav && !bought;
    if (ui.scope === 'bought') return fav && bought;
    return true;
  }

  function getFilteredProducts() {
    const q = ui.search.trim().toLowerCase();
    const list = getAllProducts().filter((p) => {
      if (!matchesScope(p)) return false;
      if (ui.category !== 'all' && p.category !== ui.category) return false;
      if (ui.subcategory !== 'all' && p.subcategory !== ui.subcategory) return false;
      if (ui.detailcat !== 'all' && p._detail !== ui.detailcat) return false;
      if (ui.brand !== 'all' && p.brand !== ui.brand) return false;
      if (ui.rating !== 'all') {
        const minR = Number(ui.rating);
        if (minR === 3) {
          if (p.rating !== 3) return false;
        } else if (minR === 5) {
          if (p.rating !== 5) return false;
        } else if (p.rating < minR) {
          return false;
        }
      }
      if (q && !(p._q && p._q.includes(q))) return false;
      return true;
    });

    const catOrder = {};
    CATEGORIES.forEach((c, i) => { catOrder[c.id] = i; });

    list.sort((a, b) => {
      if (ui.sort === 'rating') {
        return (b.rating - a.rating) || (catOrder[a.category] - catOrder[b.category]) || (a.priceJpy - b.priceJpy);
      }
      if (ui.sort === 'category') {
        return (catOrder[a.category] - catOrder[b.category]) || a.subcategory.localeCompare(b.subcategory) || (b.rating - a.rating);
      }
      if (ui.sort === 'brand') {
        return a.brand.localeCompare(b.brand) || (b.rating - a.rating);
      }
      if (ui.sort === 'price_asc') {
        return getUnitPrice(a) - getUnitPrice(b);
      }
      if (ui.sort === 'price_desc') {
        return getUnitPrice(b) - getUnitPrice(a);
      }
      return 0;
    });
    return list;
  }

  // ===== Toast =====
  let toastTimer = null;
  let toastActionCb = null;
  const toastEl = document.getElementById('toast');
  const toastTextEl = document.getElementById('toastText');
  const toastActionEl = document.getElementById('toastAction');

  function showToast(msg, actionLabel, onAction) {
    toastTextEl.textContent = msg;
    if (actionLabel && typeof onAction === 'function') {
      toastActionEl.textContent = actionLabel;
      toastActionEl.hidden = false;
      toastActionCb = onAction;
    } else {
      toastActionEl.hidden = true;
      toastActionCb = null;
    }
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 3200);
  }

  toastActionEl.addEventListener('click', () => {
    toastEl.classList.remove('show');
    if (toastActionCb) toastActionCb();
  });

  // ===== Favorites & Lists =====
  function ensureFavEntry(productId) {
    if (!state.favorites[productId]) {
      state.favorites[productId] = {
        listIds: [],
        qty: 1,
        bought: false,
        selectedVariantIdx: 0,
      };
    }
    return state.favorites[productId];
  }

  function toggleHeart(productId) {
    const product = findProduct(productId);
    if (!product) return;
    const entry = ensureFavEntry(productId);
    const targetList = getListById(state.defaultListId) || state.lists[0];

    if (entry.listIds.length === 0) {
      entry.listIds = [targetList.id];
      saveState();
      renderAll();
      showToast(`已加入「${targetList.name}」`, '變更清單', () => openAssignModal(productId));
    } else if (entry.listIds.length === 1 && entry.listIds[0] === targetList.id) {
      entry.listIds = [];
      saveState();
      renderAll();
      showToast(`已從「${targetList.name}」移除`, '復原', () => {
        ensureFavEntry(productId).listIds = [targetList.id];
        saveState();
        renderAll();
      });
    } else {
      // 在多個清單或其他清單中，打開快速指定視窗避免誤刪
      openAssignModal(productId);
    }
  }

  function toggleProductInList(productId, listId) {
    const entry = ensureFavEntry(productId);
    const idx = entry.listIds.indexOf(listId);
    if (idx === -1) {
      entry.listIds.push(listId);
    } else {
      entry.listIds.splice(idx, 1);
    }
    saveState();
    renderAll();
  }

  function createNewList() {
    const name = window.prompt('請輸入新收藏清單名稱（例如：大阪必買、送家人）');
    if (!name || !name.trim()) return null;
    const newList = {
      id: `list-${Date.now()}`,
      name: name.trim().slice(0, 20),
      isDefault: false,
    };
    state.lists.push(newList);
    saveState();
    renderAll();
    showToast(`已建立「${newList.name}」`);
    return newList;
  }

  // ===== Renderers =====
  function renderHeader() {
    const all = getAllProducts();
    const favItems = all.filter((p) => isFavorited(p.id));
    const unboughtFav = favItems.filter((p) => !(state.favorites[p.id] && state.favorites[p.id].bought));
    const totalJpy = unboughtFav.reduce((sum, p) => {
      const qty = Math.max(1, Number((state.favorites[p.id] || {}).qty) || 1);
      return sum + getUnitPrice(p) * qty;
    }, 0);

    const badge = document.getElementById('wishlistBadge');
    badge.textContent = String(favItems.length);

    const summary = document.getElementById('headerSummary');
    const rateTxt = `<a href="#rateSection" class="rate-pill num">匯率 1 ¥ = ${state.rate} NT$</a>`;
    if (favItems.length === 0) {
      summary.innerHTML = `共 <strong class="num">${all.length}</strong> 件精選商品 · 點右上角愛心即可收藏到清單 ${rateTxt}`;
    } else {
      summary.innerHTML = `共 <strong class="num">${all.length}</strong> 件 · 已收藏 <strong class="num">${favItems.length}</strong> 件（未買 ${unboughtFav.length} 件，預估 <strong class="num">${fmtJpy(totalJpy)}</strong> / 約 <strong class="num">${fmtTwd(totalJpy)}</strong>） ${rateTxt}`;
    }
  }

  function renderCategoryNav() {
    const all = getAllProducts().filter(matchesScope);
    const primaryEl = document.getElementById('primaryCats');
    const subWrap = document.getElementById('subcatBar');
    const detailWrap = document.getElementById('detailcatBar');

    const catCounts = {};
    all.forEach((p) => { catCounts[p.category] = (catCounts[p.category] || 0) + 1; });

    let html = `<button type="button" class="cat-pill ${ui.category === 'all' ? 'active' : ''}" data-cat="all">全部 <span class="pill-num num">${all.length}</span></button>`;
    CATEGORIES.forEach((c) => {
      html += `<button type="button" class="cat-pill ${ui.category === c.id ? 'active' : ''}" data-cat="${esc(c.id)}">${esc(c.name)} <span class="pill-num num">${catCounts[c.id] || 0}</span></button>`;
    });
    primaryEl.innerHTML = html;

    if (ui.category === 'all') {
      subWrap.hidden = true;
      subWrap.innerHTML = '';
      detailWrap.hidden = true;
      detailWrap.innerHTML = '';
    } else {
      const cat = getCategory(ui.category);
      const inCat = all.filter((p) => p.category === cat.id);
      const subCounts = {};
      inCat.forEach((p) => { subCounts[p.subcategory] = (subCounts[p.subcategory] || 0) + 1; });

      let subHtml = `<span class="subcat-label">${esc(cat.name)}子目錄：</span>`;
      subHtml += `<button type="button" class="sub-pill ${ui.subcategory === 'all' ? 'active' : ''}" data-sub="all">全部 <span class="pill-num num">${inCat.length}</span></button>`;
      cat.subcategories.forEach((s) => {
        subHtml += `<button type="button" class="sub-pill ${ui.subcategory === s.id ? 'active' : ''}" data-sub="${esc(s.id)}">${esc(s.name)} <span class="pill-num num">${subCounts[s.id] || 0}</span></button>`;
      });
      subWrap.innerHTML = subHtml;
      subWrap.hidden = false;

      const tx = window.JAPAN_TAXONOMY;
      const details = (ui.subcategory !== 'all' && tx) ? tx.getDetailList(cat.id, ui.subcategory) : [];
      if (ui.subcategory === 'all' || !details.length) {
        detailWrap.hidden = true;
        detailWrap.innerHTML = '';
      } else {
        const subObj = getSubcategory(cat.id, ui.subcategory);
        const inSub = inCat.filter((p) => p.subcategory === ui.subcategory);
        const detCounts = {};
        inSub.forEach((p) => { if (p._detail) detCounts[p._detail] = (detCounts[p._detail] || 0) + 1; });

        if (ui.detailcat !== 'all' && !detCounts[ui.detailcat]) {
          ui.detailcat = 'all';
        }

        let detHtml = `<span class="detailcat-label">${esc(subObj.name)}細目：</span>`;
        detHtml += `<button type="button" class="detail-pill ${ui.detailcat === 'all' ? 'active' : ''}" data-detail="all">全部 <span class="pill-num num">${inSub.length}</span></button>`;
        details.forEach((d) => {
          const cnt = detCounts[d.id] || 0;
          if (cnt === 0) return;
          detHtml += `<button type="button" class="detail-pill ${ui.detailcat === d.id ? 'active' : ''}" data-detail="${esc(d.id)}">${esc(d.name)} <span class="pill-num num">${cnt}</span></button>`;
        });
        detailWrap.innerHTML = detHtml;
        detailWrap.hidden = false;
      }
    }
  }

  function renderBrandFilter() {
    const sel = document.getElementById('brandFilter');
    const pool = getAllProducts().filter((p) => {
      if (!matchesScope(p)) return false;
      if (ui.category !== 'all' && p.category !== ui.category) return false;
      if (ui.subcategory !== 'all' && p.subcategory !== ui.subcategory) return false;
      if (ui.detailcat !== 'all' && p._detail !== ui.detailcat) return false;
      return true;
    });
    const counts = {};
    pool.forEach((p) => { counts[p.brand] = (counts[p.brand] || 0) + 1; });
    const brands = Object.keys(counts).sort((a, b) => a.localeCompare(b));

    if (ui.brand !== 'all' && !counts[ui.brand]) ui.brand = 'all';

    let html = `<option value="all">全部品牌（${pool.length}）</option>`;
    brands.forEach((b) => {
      html += `<option value="${esc(b)}" ${ui.brand === b ? 'selected' : ''}>${esc(b)}（${counts[b]}）</option>`;
    });
    sel.innerHTML = html;
  }

  function renderGrid() {
    const items = getFilteredProducts();
    ui.filteredIds = items.map((p) => p.id);

    const grid = document.getElementById('productGrid');
    const empty = document.getElementById('emptyState');
    const resCount = document.getElementById('resultCount');
    const loadBar = document.getElementById('loadMoreBar');
    const loadInfo = document.getElementById('loadMoreInfo');
    const loadBtn = document.getElementById('loadMoreBtn');

    const shownItems = items.slice(0, ui.visibleLimit);
    if (items.length > shownItems.length) {
      resCount.textContent = `顯示 ${shownItems.length} / ${items.length} 件商品`;
    } else {
      resCount.textContent = `顯示 ${items.length} 件商品`;
    }

    if (items.length === 0) {
      grid.innerHTML = '';
      empty.hidden = false;
      loadBar.hidden = true;
      return;
    }
    empty.hidden = true;

    grid.innerHTML = shownItems.map((p) => {
      const cat = getCategory(p.category);
      const sub = getSubcategory(p.category, p.subcategory);
      const favEntry = state.favorites[p.id];
      const fav = isFavorited(p.id);
      const bought = !!(favEntry && favEntry.bought);
      const unitPrice = getUnitPrice(p);
      const selectedVar = getVariantLabel(p);
      const listNames = fav
        ? favEntry.listIds.map((lid) => {
            const l = getListById(lid);
            return l ? l.name : '';
          }).filter(Boolean)
        : [];
      const tooltip = fav ? `已收藏於：${listNames.join('、')}` : `加入「${(getListById(state.defaultListId) || state.lists[0]).name}」`;

      return `<li class="card ${bought ? 'is-bought' : ''}" data-id="${esc(p.id)}">
        <button type="button" class="fav-btn ${fav ? 'active' : ''}" data-action="heart" data-id="${esc(p.id)}" aria-label="${esc(tooltip)}" aria-pressed="${fav}" title="${esc(tooltip)}">
          ${heartSvg(fav)}
        </button>
        <div class="pic">
          ${p.productUrl
            ? `<a class="pic-link" href="${esc(p.productUrl)}" target="_blank" rel="noopener noreferrer" title="前往商品網站：${esc(p.name)}" aria-label="前往 ${esc(p.name)} 商品網站">${window.renderProductArt(p)}<span class="pic-ext-badge" aria-hidden="true">網站 ↗</span></a>`
            : `<button type="button" class="card-body-btn" style="height:100%;" data-action="detail" data-id="${esc(p.id)}" aria-label="檢視 ${esc(p.name)} 詳情">${window.renderProductArt(p)}</button>`}
        </div>
        <button type="button" class="card-body-btn" data-action="detail" data-id="${esc(p.id)}">
          <div class="card-body">
            <h3 class="nm">${esc(p.name)}</h3>
            <div class="mt">${esc(p.brand)} · ${esc(sub.name)}</div>
            <div class="stars-row" title="推薦指數 ${p.rating} / 5 顆星">
              ${starsHtml(p.rating)}
            </div>
            <div class="prices">
              <span class="price-jpy num">${fmtJpy(unitPrice)}</span>
              <span class="price-twd num">約 ${fmtTwd(unitPrice)}</span>
            </div>
            <div class="card-foot">
              ${p.variants && p.variants.length
                ? (fav && selectedVar
                    ? `<span class="selected-var">已選：${esc(selectedVar)}</span>`
                    : `<span class="go">${p.variants.length} 款可選，點看詳情</span>`)
                : `<span class="mt" style="font-size:11.5px;">${esc(sub.name)}${p._detailName ? ` › ${esc(p._detailName)}` : ''}</span>`}
              ${fav
                ? `<div class="list-chip-row">${listNames.slice(0, 2).map((n) => `<span class="mini-list-chip ${bought ? 'bought' : ''}">${bought ? '✓ ' : '♥ '}${esc(n)}</span>`).join('')}${listNames.length > 2 ? `<span class="mini-list-chip">+${listNames.length - 2}</span>` : ''}</div>`
                : ''}
            </div>
          </div>
        </button>
      </li>`;
    }).join('');

    if (items.length > shownItems.length) {
      const remain = items.length - shownItems.length;
      loadInfo.textContent = `目前已顯示 ${shownItems.length} / ${items.length} 件商品（尚有 ${remain} 件）`;
      loadBtn.textContent = `載入更多 (+${Math.min(PAGE_SIZE, remain)})`;
      document.getElementById('showAllBtn').hidden = remain > 300;
      loadBar.hidden = false;
    } else {
      loadBar.hidden = true;
    }
  }

  function renderWishlistDrawer() {
    const tabsEl = document.getElementById('wishlistTabs');
    const defaultSel = document.getElementById('defaultListSelect');
    const renameBtn = document.getElementById('renameListBtn');
    const deleteBtn = document.getElementById('deleteListBtn');
    const summaryEl = document.getElementById('wishlistSummary');
    const bodyEl = document.getElementById('wishlistBody');

    if (ui.activeDrawerList !== 'all' && !getListById(ui.activeDrawerList)) {
      ui.activeDrawerList = 'all';
    }

    const all = getAllProducts();
    const allFav = all.filter((p) => isFavorited(p.id));

    let tabsHtml = `<button type="button" class="cat-pill btn-sm ${ui.activeDrawerList === 'all' ? 'active' : ''}" data-drawer-list="all">全部收藏 <span class="pill-num num">${allFav.length}</span></button>`;
    state.lists.forEach((l) => {
      const cnt = allFav.filter((p) => state.favorites[p.id].listIds.includes(l.id)).length;
      tabsHtml += `<button type="button" class="cat-pill btn-sm ${ui.activeDrawerList === l.id ? 'active' : ''}" data-drawer-list="${esc(l.id)}">${esc(l.name)} <span class="pill-num num">${cnt}</span></button>`;
    });
    tabsEl.innerHTML = tabsHtml;

    defaultSel.innerHTML = state.lists.map((l) => `<option value="${esc(l.id)}" ${state.defaultListId === l.id ? 'selected' : ''}>${esc(l.name)}</option>`).join('');

    const activeListObj = getListById(ui.activeDrawerList);
    renameBtn.hidden = !activeListObj;
    deleteBtn.hidden = !activeListObj || activeListObj.isDefault || state.lists.length <= 1;

    const shown = ui.activeDrawerList === 'all'
      ? allFav
      : allFav.filter((p) => state.favorites[p.id].listIds.includes(ui.activeDrawerList));

    const unbought = shown.filter((p) => !state.favorites[p.id].bought);
    const totalJpy = unbought.reduce((s, p) => s + getUnitPrice(p) * Math.max(1, Number(state.favorites[p.id].qty) || 1), 0);
    const totalBought = shown.length - unbought.length;
    const pct = Math.min(100, Math.round((totalJpy / TAX_FREE_JPY) * 100));
    const remain = Math.max(0, TAX_FREE_JPY - totalJpy);

    summaryEl.innerHTML = `
      <div class="summary-nums">
        <div>
          <div style="font-size:12px;color:var(--muted);">
            共 ${shown.length} 項（未買 ${unbought.length}・已買 ${totalBought}）
          </div>
          <div class="summary-total-jpy num">${fmtJpy(totalJpy)}</div>
        </div>
        <div class="summary-total-twd num">約 ${fmtTwd(totalJpy)}</div>
      </div>
      <div class="taxfree-bar">
        <div class="taxfree-text ${remain === 0 && totalJpy > 0 ? 'done' : ''} num">
          ${totalJpy === 0
            ? '加入商品後自動計算日本免稅門檻（¥5,000）'
            : remain === 0
              ? '已達單店免稅門檻 ¥5,000（記得攜帶護照）'
              : `距離日本單店免稅門檻 ¥5,000 還差 ${fmtJpy(remain)}（約 ${fmtTwd(remain)}）`}
        </div>
        <div class="taxfree-track">
          <div class="taxfree-fill ${remain === 0 && totalJpy > 0 ? 'done' : ''}" style="width:${pct}%"></div>
        </div>
      </div>
    `;

    if (shown.length === 0) {
      bodyEl.innerHTML = `<div class="empty-state" style="padding:36px 14px;">
        <p>${activeListObj ? `「${esc(activeListObj.name)}」目前還是空的。` : '尚未收藏任何商品。'}</p>
        <p style="font-size:12.5px;">點擊商品卡片右上角的愛心即可快速加入！</p>
      </div>`;
      return;
    }

    // 未買的排前面，已買的排後面
    const sorted = [...shown].sort((a, b) => Number(!!state.favorites[a.id].bought) - Number(!!state.favorites[b.id].bought));

    bodyEl.innerHTML = sorted.map((p) => {
      const fav = state.favorites[p.id];
      const qty = Math.max(1, Number(fav.qty) || 1);
      const unit = getUnitPrice(p);
      const subJpy = unit * qty;
      const varLabel = getVariantLabel(p);
      const cat = getCategory(p.category);
      const sub = getSubcategory(p.category, p.subcategory);
      const listNames = fav.listIds.map((lid) => (getListById(lid) || {}).name).filter(Boolean);

      return `<div class="wish-item ${fav.bought ? 'is-bought' : ''}" data-id="${esc(p.id)}">
        <div class="wish-thumb">${p.productUrl
          ? `<a href="${esc(p.productUrl)}" target="_blank" rel="noopener noreferrer" title="前往商品網站：${esc(p.name)}">${window.renderProductArt(p)}</a>`
          : window.renderProductArt(p)}</div>
        <div>
          <div class="wish-top">
            <div class="wish-name" data-action="detail" data-id="${esc(p.id)}">${esc(p.name)}</div>
            <button type="button" class="btn btn-sm btn-ghost" style="height:24px;padding:0 6px;" data-action="remove-wish" data-id="${esc(p.id)}" title="移除收藏">✕</button>
          </div>
          <div class="wish-meta">${esc(p.brand)} · ${esc(cat.name)} › ${esc(sub.name)}${varLabel ? ` · ${esc(varLabel)}` : ''}</div>
          <div class="stars-row" style="margin-top:3px;">${starsHtml(p.rating)}</div>
          <div class="wish-controls">
            <div class="qty-stepper">
              <button type="button" data-action="qty-dec" data-id="${esc(p.id)}" aria-label="減少數量">−</button>
              <span class="num">${qty}</span>
              <button type="button" data-action="qty-inc" data-id="${esc(p.id)}" aria-label="增加數量">＋</button>
            </div>
            <div class="wish-prices num">
              <strong>${fmtJpy(subJpy)}</strong>
              <span class="twd">約 ${fmtTwd(subJpy)}</span>
            </div>
          </div>
          <div class="wish-bottom-row">
            <label class="bought-toggle">
              <input type="checkbox" data-action="toggle-bought" data-id="${esc(p.id)}" ${fav.bought ? 'checked' : ''} />
              <span>已買到</span>
            </label>
            <button type="button" class="btn btn-sm btn-ghost" style="height:24px;padding:0 6px;color:var(--accent);" data-action="open-assign" data-id="${esc(p.id)}">
              清單：${esc(listNames.join('、'))} ▾
            </button>
          </div>
        </div>
      </div>`;
    }).join('');
  }

  function renderDetailModal() {
    const p = findProduct(ui.detailProductId);
    if (!p) return;

    const cat = getCategory(p.category);
    const sub = getSubcategory(p.category, p.subcategory);
    const tier = RATING_TIERS[p.rating] || RATING_TIERS[3];
    const favEntry = state.favorites[p.id];
    const fav = isFavorited(p.id);
    const unitPrice = getUnitPrice(p);
    const idx = favEntry && Number.isInteger(favEntry.selectedVariantIdx) ? favEntry.selectedVariantIdx : 0;

    document.getElementById('detailTitle').textContent = p.name;
    document.getElementById('detailSub').textContent = `${p.brand}${p.jpName ? ` · ${p.jpName}` : ''}`;

    const body = document.getElementById('detailBody');
    body.innerHTML = `
      <div class="detail-grid">
        <div class="detail-art">${p.productUrl
          ? `<a href="${esc(p.productUrl)}" target="_blank" rel="noopener noreferrer" title="點此前往商品網站">${window.renderProductArt(p)}<span class="pic-ext-badge" aria-hidden="true">前往網站 ↗</span></a>`
          : window.renderProductArt(p)}</div>
        <div>
          <div class="detail-meta-tags">
            <span class="tag-chip">${esc(cat.name)} › ${esc(sub.name)}${p._detailName ? ` › ${esc(p._detailName)}` : ''}</span>
          </div>
          <div class="stars-row">
            ${starsHtml(p.rating)}
            <strong style="font-size:13px;">${p.rating} / 5 顆星</strong>
          </div>
          <div class="detail-price-box">
            <span class="price-jpy num">${fmtJpy(unitPrice)}</span>
            <span class="price-twd num">約 ${fmtTwd(unitPrice)}（匯率 ${state.rate}）</span>
          </div>
          <div class="detail-link-row">
            ${p.productUrl ? `<a class="detail-ext-btn" href="${esc(p.productUrl)}" target="_blank" rel="noopener noreferrer">前往商品網站 ↗</a>` : ''}
          </div>
          ${p.variants && p.variants.length ? `
            <div class="variant-section">
              <span class="section-label">選擇款式 / 色號 / 規格</span>
              <div class="variant-pills">
                ${p.variants.map((v, i) => `
                  <button type="button" class="var-pill ${i === idx ? 'active' : ''}" data-action="pick-var" data-var-idx="${i}">
                    ${esc(v.label)} · <span class="num">${fmtJpy(v.priceJpy)}</span>
                  </button>
                `).join('')}
              </div>
            </div>
          ` : ''}
          <p class="detail-desc">${esc(p.description || '')}</p>
          <p class="detail-store"><strong>建議購買通路：</strong>${esc(p.whereToBuy)}</p>

          <div class="assign-lists-box">
            <span class="section-label">加入收藏清單（可多選）</span>
            <div class="list-checkboxes">
              ${state.lists.map((l) => {
                const checked = !!(favEntry && favEntry.listIds.includes(l.id));
                return `<label class="list-check-label ${checked ? 'checked' : ''}">
                  <input type="checkbox" data-action="detail-list-toggle" data-list-id="${esc(l.id)}" ${checked ? 'checked' : ''} />
                  <span>${esc(l.name)}</span>
                </label>`;
              }).join('')}
              <button type="button" class="btn btn-sm" data-action="detail-new-list">+ 新清單</button>
            </div>
          </div>
        </div>
      </div>
    `;

    const actionBtn = document.getElementById('detailFavActionBtn');
    const targetList = getListById(state.defaultListId) || state.lists[0];
    actionBtn.textContent = fav ? '♥ 已收藏（打開清單）' : `♡ 加入「${targetList.name}」`;

    const pos = ui.filteredIds.indexOf(p.id);
    const pager = document.getElementById('detailPager');
    const prevBtn = document.getElementById('prevItemBtn');
    const nextBtn = document.getElementById('nextItemBtn');
    if (pos !== -1) {
      pager.textContent = `${pos + 1} / ${ui.filteredIds.length}`;
      prevBtn.disabled = pos === 0;
      nextBtn.disabled = pos === ui.filteredIds.length - 1;
    } else {
      pager.textContent = '';
      prevBtn.disabled = true;
      nextBtn.disabled = true;
    }
  }

  function renderAssignModal() {
    const p = findProduct(ui.assignProductId);
    if (!p) return;
    const entry = state.favorites[p.id];
    document.getElementById('assignSub').textContent = `${p.name}（${fmtJpy(getUnitPrice(p))} / 約 ${fmtTwd(getUnitPrice(p))}）`;
    document.getElementById('assignBody').innerHTML = `
      <div class="list-checkboxes" style="flex-direction:column;align-items:stretch;">
        ${state.lists.map((l) => {
          const checked = !!(entry && entry.listIds.includes(l.id));
          return `<label class="list-check-label ${checked ? 'checked' : ''}" style="padding:9px 12px;">
            <input type="checkbox" data-action="assign-toggle" data-list-id="${esc(l.id)}" ${checked ? 'checked' : ''} />
            <span>${esc(l.name)}</span>
          </label>`;
        }).join('')}
      </div>
      <div class="new-list-inline">
        <input type="text" id="quickNewListName" placeholder="建立新清單名稱…" maxlength="20" />
        <button type="button" class="btn btn-sm btn-primary" data-action="quick-create-list">建立並加入</button>
      </div>
    `;
  }

  function refreshBackupJson() {
    const el = document.getElementById('backupJson');
    if (el) {
      el.value = JSON.stringify(state, null, 2);
    }
  }

  function renderAll() {
    renderHeader();
    renderCategoryNav();
    renderBrandFilter();
    renderGrid();
    renderWishlistDrawer();
    if (document.getElementById('detailModal').open && ui.detailProductId) {
      renderDetailModal();
    }
    if (document.getElementById('assignModal').open && ui.assignProductId) {
      renderAssignModal();
    }
  }

  // ===== Open/Close helpers =====
  function openDetail(productId) {
    ui.detailProductId = productId;
    renderDetailModal();
    document.getElementById('detailModal').showModal();
  }

  function openAssignModal(productId) {
    ui.assignProductId = productId;
    renderAssignModal();
    document.getElementById('assignModal').showModal();
  }

  function openWishlistDrawer() {
    renderWishlistDrawer();
    document.getElementById('drawerBackdrop').hidden = false;
    const drawer = document.getElementById('wishlistDrawer');
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
  }

  function closeWishlistDrawer() {
    document.getElementById('drawerBackdrop').hidden = true;
    const drawer = document.getElementById('wishlistDrawer');
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
  }

  // ===== Form Modal =====
  function populateFormCategories(selectedCat, selectedSub) {
    const catSel = document.getElementById('fCat');
    catSel.innerHTML = CATEGORIES.map((c) => `<option value="${esc(c.id)}" ${c.id === selectedCat ? 'selected' : ''}>${esc(c.name)}</option>`).join('');
    populateFormSubcats(selectedCat || CATEGORIES[0].id, selectedSub);
  }

  function populateFormSubcats(catId, selectedSub) {
    const cat = getCategory(catId);
    const subSel = document.getElementById('fSubcat');
    subSel.innerHTML = cat.subcategories.map((s) => `<option value="${esc(s.id)}" ${s.id === selectedSub ? 'selected' : ''}>${esc(s.name)}</option>`).join('');
  }

  function renderFormStars() {
    const wrap = document.getElementById('fStarPicker');
    wrap.innerHTML = [1, 2, 3, 4, 5].map((n) => `
      <button type="button" class="star-pick-btn ${n <= ui.formRating ? 'active' : ''}" data-star="${n}" aria-label="${n} 顆星">★</button>
    `).join('') + `<span style="font-size:12px;color:var(--muted);margin-left:6px;">${ui.formRating} / 5 顆星</span>`;
  }

  function updateFormTwdPreview() {
    const val = Number(document.getElementById('fPrice').value) || 0;
    document.getElementById('fTwdPreview').textContent = val > 0 ? `換算約 ${fmtTwd(val)}` : '';
  }

  function openAddForm() {
    ui.editingProductId = null;
    document.getElementById('formTitle').textContent = '新增商品';
    document.getElementById('deleteProductBtn').hidden = true;
    document.getElementById('fName').value = '';
    document.getElementById('fJpName').value = '';
    document.getElementById('fBrand').value = '';
    document.getElementById('fPrice').value = '';
    populateFormCategories(ui.category !== 'all' ? ui.category : 'makeup', ui.subcategory !== 'all' ? ui.subcategory : undefined);
    ui.formRating = 4;
    renderFormStars();
    document.getElementById('fYearTag').value = '2026 自訂新增';
    document.getElementById('fStore').value = '';
    document.getElementById('fDesc').value = '';
    document.getElementById('fProductUrl').value = '';
    document.getElementById('fImageUrl').value = '';
    updateFormTwdPreview();
    document.getElementById('formModal').showModal();
  }

  function openEditForm(productId) {
    const p = findProduct(productId);
    if (!p) return;
    ui.editingProductId = productId;
    document.getElementById('formTitle').textContent = '編輯商品';
    document.getElementById('deleteProductBtn').hidden = false;
    document.getElementById('fName').value = p.name || '';
    document.getElementById('fJpName').value = p.jpName || '';
    document.getElementById('fBrand').value = p.brand || '';
    document.getElementById('fPrice').value = p.priceJpy || '';
    populateFormCategories(p.category, p.subcategory);
    ui.formRating = Math.max(1, Math.min(5, p.rating || 4));
    renderFormStars();
    document.getElementById('fYearTag').value = p.yearTag || '';
    document.getElementById('fStore').value = p.whereToBuy || '';
    document.getElementById('fDesc').value = p.description || '';
    document.getElementById('fProductUrl').value = p.productUrl || '';
    document.getElementById('fImageUrl').value = p.imageUrl || '';
    updateFormTwdPreview();
    document.getElementById('detailModal').close();
    document.getElementById('formModal').showModal();
  }

  // ===== Events =====
  document.getElementById('primaryCats').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cat]');
    if (!btn) return;
    ui.category = btn.dataset.cat;
    ui.subcategory = 'all';
    ui.detailcat = 'all';
    ui.visibleLimit = PAGE_SIZE;
    renderAll();
  });

  document.getElementById('subcatBar').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-sub]');
    if (!btn) return;
    ui.subcategory = btn.dataset.sub;
    ui.detailcat = 'all';
    ui.visibleLimit = PAGE_SIZE;
    renderAll();
  });

  document.getElementById('detailcatBar').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-detail]');
    if (!btn) return;
    ui.detailcat = btn.dataset.detail;
    ui.visibleLimit = PAGE_SIZE;
    renderAll();
  });

  let searchTimer = null;
  document.getElementById('searchInput').addEventListener('input', (e) => {
    ui.search = e.target.value;
    ui.visibleLimit = PAGE_SIZE;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      renderGrid();
    }, 120);
  });

  document.getElementById('brandFilter').addEventListener('change', (e) => {
    ui.brand = e.target.value;
    ui.visibleLimit = PAGE_SIZE;
    renderGrid();
  });

  document.getElementById('ratingFilter').addEventListener('change', (e) => {
    ui.rating = e.target.value;
    ui.visibleLimit = PAGE_SIZE;
    renderGrid();
  });

  document.querySelectorAll('[data-scope]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.scope = btn.dataset.scope;
      ui.visibleLimit = PAGE_SIZE;
      document.querySelectorAll('[data-scope]').forEach((b) => b.classList.toggle('active', b === btn));
      renderAll();
    });
  });

  document.querySelectorAll('[data-sort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.sort = btn.dataset.sort;
      ui.visibleLimit = PAGE_SIZE;
      document.querySelectorAll('[data-sort]').forEach((b) => b.classList.toggle('active', b === btn));
      renderGrid();
    });
  });

  document.getElementById('loadMoreBtn').addEventListener('click', () => {
    ui.visibleLimit += PAGE_SIZE;
    renderGrid();
  });

  document.getElementById('showAllBtn').addEventListener('click', () => {
    ui.visibleLimit = Infinity;
    renderGrid();
  });

  document.getElementById('resetFiltersBtn').addEventListener('click', () => {
    ui.category = 'all';
    ui.subcategory = 'all';
    ui.detailcat = 'all';
    ui.brand = 'all';
    ui.rating = 'all';
    ui.search = '';
    ui.scope = 'all';
    ui.visibleLimit = PAGE_SIZE;
    document.getElementById('searchInput').value = '';
    document.getElementById('ratingFilter').value = 'all';
    document.querySelectorAll('[data-scope]').forEach((b) => b.classList.toggle('active', b.dataset.scope === 'all'));
    renderAll();
  });

  document.getElementById('productGrid').addEventListener('click', (e) => {
    const heart = e.target.closest('[data-action="heart"]');
    if (heart) {
      e.stopPropagation();
      toggleHeart(heart.dataset.id);
      return;
    }
    const detail = e.target.closest('[data-action="detail"]');
    if (detail) {
      openDetail(detail.dataset.id);
    }
  });

  // Header & Drawer buttons
  document.getElementById('shareBtn').addEventListener('click', async () => {
    const shareData = {
      title: '日本必買購物清單',
      text: '日本必買 20,266 件購物清單（含便利商店推薦、朋友推薦、分類子目錄與雙幣標價）',
      url: location.href,
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(location.href);
      showToast('已複製分享連結，可以直接傳給朋友！');
    } catch {
      window.prompt('複製以下連結分享給朋友：', location.href);
    }
  });
  document.getElementById('openWishlistBtn').addEventListener('click', openWishlistDrawer);
  document.getElementById('closeWishlistBtn').addEventListener('click', closeWishlistDrawer);
  document.getElementById('drawerBackdrop').addEventListener('click', closeWishlistDrawer);
  document.getElementById('openAddBtn').addEventListener('click', openAddForm);

  document.getElementById('wishlistTabs').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-drawer-list]');
    if (!btn) return;
    ui.activeDrawerList = btn.dataset.drawerList;
    renderWishlistDrawer();
  });

  document.getElementById('defaultListSelect').addEventListener('change', (e) => {
    state.defaultListId = e.target.value;
    saveState();
    renderAll();
    const l = getListById(state.defaultListId);
    if (l) showToast(`之後點愛心會預設加入「${l.name}」`);
  });

  document.getElementById('newListBtn').addEventListener('click', () => {
    const created = createNewList();
    if (created) {
      ui.activeDrawerList = created.id;
      renderWishlistDrawer();
    }
  });

  document.getElementById('renameListBtn').addEventListener('click', () => {
    const l = getListById(ui.activeDrawerList);
    if (!l) return;
    const next = window.prompt('重新命名清單', l.name);
    if (!next || !next.trim()) return;
    l.name = next.trim().slice(0, 20);
    saveState();
    renderAll();
  });

  document.getElementById('deleteListBtn').addEventListener('click', () => {
    const l = getListById(ui.activeDrawerList);
    if (!l || l.isDefault || state.lists.length <= 1) return;
    if (!window.confirm(`確定要刪除「${l.name}」清單嗎？（商品本身不會被刪除）`)) return;
    state.lists = state.lists.filter((x) => x.id !== l.id);
    Object.values(state.favorites).forEach((fav) => {
      if (Array.isArray(fav.listIds)) {
        fav.listIds = fav.listIds.filter((id) => id !== l.id);
      }
    });
    if (state.defaultListId === l.id) state.defaultListId = state.lists[0].id;
    ui.activeDrawerList = 'all';
    saveState();
    renderAll();
    showToast(`已刪除「${l.name}」`);
  });

  document.getElementById('wishlistBody').addEventListener('click', (e) => {
    const target = e.target.closest('[data-action]');
    if (!target) return;
    const id = target.dataset.id;
    const action = target.dataset.action;
    if (action === 'detail') {
      closeWishlistDrawer();
      openDetail(id);
    } else if (action === 'remove-wish') {
      const entry = ensureFavEntry(id);
      if (ui.activeDrawerList === 'all') {
        entry.listIds = [];
      } else {
        entry.listIds = entry.listIds.filter((lid) => lid !== ui.activeDrawerList);
      }
      saveState();
      renderAll();
    } else if (action === 'qty-inc') {
      const entry = ensureFavEntry(id);
      entry.qty = (Number(entry.qty) || 1) + 1;
      saveState();
      renderAll();
    } else if (action === 'qty-dec') {
      const entry = ensureFavEntry(id);
      entry.qty = Math.max(1, (Number(entry.qty) || 1) - 1);
      saveState();
      renderAll();
    } else if (action === 'open-assign') {
      openAssignModal(id);
    }
  });

  document.getElementById('wishlistBody').addEventListener('change', (e) => {
    if (e.target.dataset.action === 'toggle-bought') {
      const id = e.target.dataset.id;
      const entry = ensureFavEntry(id);
      entry.bought = e.target.checked;
      saveState();
      renderAll();
    }
  });

  document.getElementById('copyListTextBtn').addEventListener('click', async () => {
    const all = getAllProducts().filter((p) => isFavorited(p.id));
    const shown = ui.activeDrawerList === 'all'
      ? all
      : all.filter((p) => state.favorites[p.id].listIds.includes(ui.activeDrawerList));
    const activeObj = getListById(ui.activeDrawerList);
    const title = activeObj ? activeObj.name : '全部收藏清單';

    if (shown.length === 0) {
      showToast('目前清單是空的');
      return;
    }

    let totalJpy = 0;
    const lines = [`【日本必買 - ${title}】`];
    shown.forEach((p) => {
      const fav = state.favorites[p.id];
      const qty = Math.max(1, Number(fav.qty) || 1);
      const sub = getUnitPrice(p) * qty;
      if (!fav.bought) totalJpy += sub;
      const varTxt = getVariantLabel(p);
      lines.push(`${fav.bought ? '[已買]' : '[未買]'} ${p.name}${varTxt ? ` (${varTxt})` : ''} x${qty} — ${fmtJpy(sub)} / 約 ${fmtTwd(sub)}`);
    });
    lines.push(`未買預估總計：${fmtJpy(totalJpy)}（約 ${fmtTwd(totalJpy)}，匯率 ${state.rate}）`);
    const text = lines.join('\n');
    try {
      await navigator.clipboard.writeText(text);
      showToast('已複製清單文字（含日幣與台幣）');
    } catch {
      window.prompt('複製以下清單文字：', text);
    }
  });

  // Detail modal events
  document.getElementById('closeDetailBtn').addEventListener('click', () => {
    document.getElementById('detailModal').close();
  });

  document.getElementById('detailBody').addEventListener('click', (e) => {
    const varBtn = e.target.closest('[data-action="pick-var"]');
    if (varBtn && ui.detailProductId) {
      const entry = ensureFavEntry(ui.detailProductId);
      entry.selectedVariantIdx = Number(varBtn.dataset.varIdx) || 0;
      saveState();
      renderAll();
      return;
    }
    if (e.target.closest('[data-action="detail-new-list"]') && ui.detailProductId) {
      const created = createNewList();
      if (created) {
        toggleProductInList(ui.detailProductId, created.id);
      }
    }
  });

  document.getElementById('detailBody').addEventListener('change', (e) => {
    if (e.target.dataset.action === 'detail-list-toggle' && ui.detailProductId) {
      toggleProductInList(ui.detailProductId, e.target.dataset.listId);
    }
  });

  document.getElementById('detailFavActionBtn').addEventListener('click', () => {
    if (!ui.detailProductId) return;
    if (isFavorited(ui.detailProductId)) {
      document.getElementById('detailModal').close();
      openWishlistDrawer();
    } else {
      toggleHeart(ui.detailProductId);
      renderDetailModal();
    }
  });

  document.getElementById('prevItemBtn').addEventListener('click', () => {
    const pos = ui.filteredIds.indexOf(ui.detailProductId);
    if (pos > 0) openDetail(ui.filteredIds[pos - 1]);
  });

  document.getElementById('nextItemBtn').addEventListener('click', () => {
    const pos = ui.filteredIds.indexOf(ui.detailProductId);
    if (pos !== -1 && pos < ui.filteredIds.length - 1) openDetail(ui.filteredIds[pos + 1]);
  });

  document.getElementById('editFromDetailBtn').addEventListener('click', () => {
    if (ui.detailProductId) openEditForm(ui.detailProductId);
  });

  // Assign modal events
  document.getElementById('closeAssignBtn').addEventListener('click', () => {
    document.getElementById('assignModal').close();
  });

  document.getElementById('assignBody').addEventListener('change', (e) => {
    if (e.target.dataset.action === 'assign-toggle' && ui.assignProductId) {
      toggleProductInList(ui.assignProductId, e.target.dataset.listId);
    }
  });

  document.getElementById('assignBody').addEventListener('click', (e) => {
    if (e.target.closest('[data-action="quick-create-list"]') && ui.assignProductId) {
      const input = document.getElementById('quickNewListName');
      const name = (input.value || '').trim();
      if (!name) return;
      const newList = { id: `list-${Date.now()}`, name: name.slice(0, 20), isDefault: false };
      state.lists.push(newList);
      ensureFavEntry(ui.assignProductId).listIds.push(newList.id);
      saveState();
      renderAll();
      showToast(`已建立並加入「${newList.name}」`);
    }
  });

  // Add / Edit form events
  document.getElementById('closeFormBtn').addEventListener('click', () => document.getElementById('formModal').close());
  document.getElementById('cancelFormBtn').addEventListener('click', () => document.getElementById('formModal').close());
  document.getElementById('fCat').addEventListener('change', (e) => populateFormSubcats(e.target.value));
  document.getElementById('fPrice').addEventListener('input', updateFormTwdPreview);
  document.getElementById('fStarPicker').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-star]');
    if (!btn) return;
    ui.formRating = Number(btn.dataset.star) || 4;
    renderFormStars();
  });

  document.getElementById('productForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const payload = {
      name: document.getElementById('fName').value.trim(),
      jpName: document.getElementById('fJpName').value.trim(),
      brand: document.getElementById('fBrand').value.trim(),
      priceJpy: Math.max(1, Math.round(Number(document.getElementById('fPrice').value) || 0)),
      category: document.getElementById('fCat').value,
      subcategory: document.getElementById('fSubcat').value,
      rating: ui.formRating,
      yearTag: document.getElementById('fYearTag').value.trim(),
      whereToBuy: document.getElementById('fStore').value.trim(),
      description: document.getElementById('fDesc').value.trim(),
      productUrl: document.getElementById('fProductUrl').value.trim(),
      imageUrl: document.getElementById('fImageUrl').value.trim(),
    };

    if (ui.editingProductId) {
      const isCustom = state.customProducts.some((p) => p.id === ui.editingProductId);
      if (isCustom) {
        state.customProducts = state.customProducts.map((p) => p.id === ui.editingProductId ? { ...p, ...payload } : p);
      } else {
        state.productOverrides[ui.editingProductId] = payload;
      }
      showToast('已更新商品資料');
    } else {
      const id = `custom-${Date.now()}`;
      state.customProducts.push({
        id,
        ...payload,
        buzzSources: ['自訂新增'],
        buzzReason: '使用者自行新增的日本必買口袋名單。',
        artType: 'box',
        artTone: '#d9cfc0',
      });
      // 自動加入目前預設收藏清單
      ensureFavEntry(id).listIds = [state.defaultListId];
      showToast('已新增並加入收藏清單');
    }

    saveState();
    document.getElementById('formModal').close();
    renderAll();
  });

  document.getElementById('deleteProductBtn').addEventListener('click', () => {
    if (!ui.editingProductId) return;
    if (!window.confirm('確定要刪除這項商品嗎？')) return;
    state.deletedIds.push(ui.editingProductId);
    delete state.favorites[ui.editingProductId];
    saveState();
    document.getElementById('formModal').close();
    renderAll();
    showToast('已刪除商品');
  });

  // Footer rate & backup
  const rateInput = document.getElementById('rateInput');
  rateInput.value = String(state.rate);
  rateInput.addEventListener('input', (e) => {
    const val = Number(e.target.value);
    if (val > 0 && val <= 1) {
      state.rate = val;
      saveState();
      renderAll();
    }
  });

  document.getElementById('resetRateBtn').addEventListener('click', () => {
    state.rate = DEFAULT_RATE;
    rateInput.value = String(DEFAULT_RATE);
    saveState();
    renderAll();
    showToast(`已恢復預設匯率 ${DEFAULT_RATE}`);
  });

  document.getElementById('copyBackupBtn').addEventListener('click', async () => {
    refreshBackupJson();
    try {
      await navigator.clipboard.writeText(document.getElementById('backupJson').value);
      showToast('已複製備份 JSON');
    } catch {
      document.getElementById('backupJson').select();
      showToast('已全選，請按複製快捷鍵');
    }
  });

  document.getElementById('applyBackupBtn').addEventListener('click', () => {
    try {
      const parsed = JSON.parse(document.getElementById('backupJson').value);
      if (!parsed || typeof parsed !== 'object') throw new Error('格式錯誤');
      localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
      state = loadState();
      allProductsCache = null;
      rateInput.value = String(state.rate);
      renderAll();
      showToast('已套用匯入資料');
    } catch (err) {
      window.alert(`匯入失敗：${err.message}`);
    }
  });

  document.getElementById('resetAllBtn').addEventListener('click', () => {
    if (!window.confirm('確定要清除所有收藏、自訂清單與修改嗎？')) return;
    localStorage.removeItem(STORAGE_KEY);
    state = defaultState();
    allProductsCache = null;
    rateInput.value = String(state.rate);
    ui.activeDrawerList = 'all';
    renderAll();
    showToast('已重置為預設狀態');
  });

  // Init
  refreshBackupJson();
  renderAll();
})();
