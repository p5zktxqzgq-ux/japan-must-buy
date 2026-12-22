(function () {
  function escAttr(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function brandShort(brand) {
    const clean = String(brand || '').trim();
    if (!clean) return '';
    return clean.length > 14 ? clean.slice(0, 14) : clean;
  }

  function shapeSvg(type, tone, ink) {
    const light = '#fbfaf7';
    const soft = 'rgba(255,255,255,0.65)';
    switch (type) {
      case 'lipstick':
        return `
          <rect x="82" y="106" width="36" height="58" rx="4" fill="#3b3733" />
          <rect x="87" y="88" width="26" height="20" rx="2" fill="#e5dfd5" stroke="${ink}" stroke-width="2" />
          <path d="M90 88 L90 56 Q100 44 110 56 L110 88 Z" fill="${tone}" stroke="${ink}" stroke-width="2" />
          <ellipse cx="100" cy="54" rx="9" ry="5" fill="${soft}" opacity="0.45" />
          <rect x="88" y="114" width="6" height="42" rx="2" fill="${soft}" opacity="0.22" />
        `;
      case 'compact':
        return `
          <ellipse cx="100" cy="108" rx="48" ry="44" fill="${tone}" stroke="${ink}" stroke-width="2.2" />
          <ellipse cx="100" cy="108" rx="35" ry="31" fill="${light}" opacity="0.42" stroke="${ink}" stroke-width="1.4" />
          <ellipse cx="100" cy="106" rx="26" ry="22" fill="${tone}" opacity="0.88" />
          <path d="M74 96 Q90 80 116 86" stroke="${soft}" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.7" />
          <rect x="92" y="146" width="16" height="6" rx="3" fill="${ink}" opacity="0.75" />
        `;
      case 'powder':
        return `
          <ellipse cx="100" cy="126" rx="44" ry="22" fill="${light}" stroke="${ink}" stroke-width="2" />
          <rect x="56" y="96" width="88" height="30" fill="${tone}" stroke="${ink}" stroke-width="2" />
          <ellipse cx="100" cy="96" rx="44" ry="20" fill="${light}" stroke="${ink}" stroke-width="2" />
          <ellipse cx="100" cy="96" rx="33" ry="13" fill="${tone}" opacity="0.55" />
          <ellipse cx="100" cy="94" rx="18" ry="6" fill="${soft}" opacity="0.75" />
        `;
      case 'palette':
        return `
          <rect x="46" y="70" width="108" height="72" rx="8" fill="${light}" stroke="${ink}" stroke-width="2.2" />
          <rect x="56" y="80" width="40" height="24" rx="3" fill="${tone}" stroke="${ink}" stroke-width="1.2" />
          <rect x="104" y="80" width="40" height="24" rx="3" fill="${tone}" opacity="0.65" stroke="${ink}" stroke-width="1.2" />
          <rect x="56" y="110" width="40" height="22" rx="3" fill="${tone}" opacity="0.45" stroke="${ink}" stroke-width="1.2" />
          <rect x="104" y="110" width="40" height="22" rx="3" fill="${tone}" opacity="0.85" stroke="${ink}" stroke-width="1.2" />
          <line x1="60" y1="74" x2="140" y2="74" stroke="${soft}" stroke-width="2" opacity="0.6" />
        `;
      case 'tube':
        return `
          <path d="M78 44 L122 44 L115 138 L85 138 Z" fill="${tone}" stroke="${ink}" stroke-width="2" stroke-linejoin="round" />
          <rect x="76" y="44" width="48" height="9" rx="2" fill="${light}" stroke="${ink}" stroke-width="1.8" />
          <rect x="86" y="138" width="28" height="22" rx="4" fill="${light}" stroke="${ink}" stroke-width="2" />
          <rect x="89" y="78" width="22" height="28" rx="2" fill="${light}" opacity="0.72" />
          <line x1="93" y1="88" x2="107" y2="88" stroke="${ink}" stroke-width="1.6" />
          <line x1="93" y1="95" x2="104" y2="95" stroke="${ink}" stroke-width="1.4" opacity="0.6" />
        `;
      case 'mascara':
        return `
          <rect x="76" y="84" width="16" height="78" rx="4" fill="${tone}" stroke="${ink}" stroke-width="2" />
          <rect x="74" y="54" width="20" height="32" rx="3" fill="#3b3733" />
          <line x1="118" y1="52" x2="118" y2="152" stroke="${ink}" stroke-width="2.4" stroke-linecap="round" />
          <rect x="112" y="130" width="12" height="28" rx="3" fill="#3b3733" />
          <ellipse cx="118" cy="64" rx="5" ry="14" fill="${ink}" opacity="0.85" />
          <line x1="111" y1="58" x2="125" y2="58" stroke="${ink}" stroke-width="1.2" />
          <line x1="110" y1="64" x2="126" y2="64" stroke="${ink}" stroke-width="1.2" />
          <line x1="111" y1="70" x2="125" y2="70" stroke="${ink}" stroke-width="1.2" />
        `;
      case 'brush':
        return `
          <path d="M92 50 L108 50 L105 90 L95 90 Z" fill="${tone}" stroke="${ink}" stroke-width="2" />
          <rect x="93" y="90" width="14" height="18" fill="#d8d1c7" stroke="${ink}" stroke-width="1.8" />
          <rect x="95" y="108" width="10" height="58" rx="4" fill="${ink}" opacity="0.85" />
          <path d="M95 50 Q100 36 105 50" fill="${tone}" stroke="${ink}" stroke-width="1.8" />
        `;
      case 'bottle':
        return `
          <rect x="74" y="76" width="52" height="86" rx="10" fill="${tone}" stroke="${ink}" stroke-width="2" />
          <rect x="88" y="54" width="24" height="22" rx="3" fill="${light}" stroke="${ink}" stroke-width="1.8" />
          <path d="M84 54 L116 54 L116 47 L96 47 L88 41 L82 46 L88 50" fill="${ink}" opacity="0.85" />
          <rect x="83" y="96" width="34" height="40" rx="3" fill="${light}" opacity="0.8" />
          <line x1="90" y1="108" x2="110" y2="108" stroke="${ink}" stroke-width="1.6" />
          <line x1="90" y1="116" x2="106" y2="116" stroke="${ink}" stroke-width="1.3" opacity="0.65" />
          <line x1="90" y1="124" x2="102" y2="124" stroke="${ink}" stroke-width="1.3" opacity="0.45" />
        `;
      case 'dropper':
        return `
          <rect x="76" y="84" width="48" height="78" rx="12" fill="${tone}" stroke="${ink}" stroke-width="2" />
          <rect x="90" y="64" width="20" height="20" rx="2" fill="${light}" stroke="${ink}" stroke-width="1.8" />
          <path d="M91 64 L91 48 Q100 36 109 48 L109 64 Z" fill="#3b3733" />
          <rect x="84" y="104" width="32" height="34" rx="2" fill="${light}" opacity="0.82" />
          <circle cx="100" cy="121" r="6" fill="${tone}" opacity="0.9" />
        `;
      case 'mask':
        return `
          <rect x="60" y="48" width="80" height="114" rx="7" fill="${tone}" stroke="${ink}" stroke-width="2" />
          <line x1="60" y1="64" x2="140" y2="64" stroke="${ink}" stroke-width="1.5" stroke-dasharray="4 3" />
          <rect x="74" y="80" width="52" height="60" rx="5" fill="${light}" opacity="0.8" />
          <circle cx="92" cy="103" r="5" fill="${tone}" opacity="0.8" />
          <circle cx="108" cy="103" r="5" fill="${tone}" opacity="0.8" />
          <path d="M92 122 Q100 128 108 122" stroke="${ink}" stroke-width="1.6" fill="none" stroke-linecap="round" />
        `;
      case 'jar':
        return `
          <rect x="60" y="88" width="80" height="64" rx="14" fill="${tone}" stroke="${ink}" stroke-width="2.2" />
          <rect x="64" y="66" width="72" height="24" rx="6" fill="${light}" stroke="${ink}" stroke-width="2" />
          <rect x="74" y="104" width="52" height="28" rx="3" fill="${light}" opacity="0.82" />
          <line x1="84" y1="115" x2="116" y2="115" stroke="${ink}" stroke-width="1.8" />
          <line x1="90" y1="123" x2="110" y2="123" stroke="${ink}" stroke-width="1.3" opacity="0.6" />
        `;
      case 'box':
        return `
          <rect x="48" y="70" width="104" height="72" rx="6" fill="${tone}" stroke="${ink}" stroke-width="2.2" />
          <rect x="48" y="70" width="104" height="20" rx="4" fill="${light}" opacity="0.55" stroke="${ink}" stroke-width="1.8" />
          <rect x="62" y="100" width="76" height="28" rx="3" fill="${light}" opacity="0.86" />
          <path d="M95 114 H105 M100 109 V119" stroke="#7d2f35" stroke-width="2.4" stroke-linecap="round" />
        `;
      case 'eyedrop':
        return `
          <path d="M74 96 Q74 82 88 80 L112 80 Q126 82 126 96 L122 146 Q120 156 100 156 Q80 156 78 146 Z" fill="${tone}" stroke="${ink}" stroke-width="2" />
          <path d="M88 80 L94 52 Q100 44 106 52 L112 80 Z" fill="${light}" stroke="${ink}" stroke-width="2" />
          <circle cx="100" cy="118" r="14" fill="${light}" opacity="0.82" />
          <path d="M100 109 Q107 118 100 126 Q93 118 100 109 Z" fill="${tone}" />
        `;
      case 'pills':
        return `
          <rect x="70" y="76" width="60" height="82" rx="10" fill="${tone}" stroke="${ink}" stroke-width="2" />
          <rect x="76" y="54" width="48" height="24" rx="5" fill="${light}" stroke="${ink}" stroke-width="2" />
          <rect x="78" y="96" width="44" height="44" rx="3" fill="${light}" opacity="0.86" />
          <rect x="88" y="110" width="24" height="12" rx="6" fill="${tone}" stroke="${ink}" stroke-width="1.4" />
          <line x1="100" y1="110" x2="100" y2="122" stroke="${ink}" stroke-width="1.4" />
        `;
      case 'patch':
        return `
          <rect x="52" y="68" width="96" height="76" rx="8" fill="${tone}" stroke="${ink}" stroke-width="2" />
          <rect x="64" y="80" width="72" height="52" rx="5" fill="${light}" opacity="0.84" />
          <circle cx="84" cy="106" r="11" fill="${tone}" opacity="0.85" stroke="${ink}" stroke-width="1.2" />
          <circle cx="116" cy="106" r="11" fill="${tone}" opacity="0.85" stroke="${ink}" stroke-width="1.2" />
        `;
      case 'cookiebox':
        return `
          <rect x="44" y="68" width="112" height="76" rx="6" fill="${tone}" stroke="${ink}" stroke-width="2.2" />
          <line x1="44" y1="90" x2="156" y2="90" stroke="${ink}" stroke-width="1.8" />
          <rect x="76" y="68" width="48" height="76" fill="${light}" opacity="0.28" />
          <rect x="64" y="102" width="72" height="28" rx="3" fill="${light}" opacity="0.86" />
          <circle cx="88" cy="116" r="7" fill="${tone}" />
          <circle cx="112" cy="116" r="7" fill="${tone}" opacity="0.7" />
        `;
      case 'snack':
        return `
          <path d="M58 56 L142 56 L136 156 L64 156 Z" fill="${tone}" stroke="${ink}" stroke-width="2" stroke-linejoin="round" />
          <path d="M58 56 L66 48 L74 56 L82 48 L90 56 L98 48 L106 56 L114 48 L122 56 L130 48 L142 56" fill="${tone}" stroke="${ink}" stroke-width="1.6" />
          <circle cx="100" cy="108" r="24" fill="${light}" opacity="0.82" />
          <circle cx="100" cy="108" r="12" fill="${tone}" opacity="0.8" />
        `;
      case 'seasoning':
        return `
          <rect x="54" y="54" width="92" height="104" rx="6" fill="${tone}" stroke="${ink}" stroke-width="2" />
          <rect x="66" y="72" width="68" height="44" rx="4" fill="${light}" opacity="0.86" />
          <path d="M78 100 Q100 80 122 100 Z" fill="${tone}" opacity="0.85" />
          <line x1="74" y1="134" x2="126" y2="134" stroke="${light}" stroke-width="2.5" opacity="0.75" />
        `;
      case 'perfume':
        return `
          <rect x="70" y="78" width="60" height="80" rx="8" fill="${tone}" stroke="${ink}" stroke-width="2" />
          <rect x="86" y="52" width="28" height="26" rx="3" fill="${ink}" opacity="0.88" />
          <rect x="94" y="44" width="12" height="8" rx="2" fill="#e5dfd5" stroke="${ink}" stroke-width="1.5" />
          <rect x="80" y="98" width="40" height="36" rx="2" fill="${light}" opacity="0.88" />
          <line x1="88" y1="112" x2="112" y2="112" stroke="${ink}" stroke-width="1.5" />
          <line x1="92" y1="120" x2="108" y2="120" stroke="${ink}" stroke-width="1.2" opacity="0.6" />
        `;
      case 'bath':
        return `
          <circle cx="86" cy="112" r="28" fill="${tone}" stroke="${ink}" stroke-width="2" />
          <circle cx="122" cy="122" r="20" fill="${light}" stroke="${ink}" stroke-width="2" />
          <circle cx="120" cy="74" r="6" fill="none" stroke="${ink}" stroke-width="1.6" opacity="0.65" />
          <circle cx="104" cy="60" r="4" fill="none" stroke="${ink}" stroke-width="1.4" opacity="0.55" />
          <circle cx="134" cy="60" r="3" fill="none" stroke="${ink}" stroke-width="1.4" opacity="0.45" />
        `;
      case 'dryer':
        return `
          <rect x="52" y="64" width="84" height="34" rx="16" fill="${tone}" stroke="${ink}" stroke-width="2.2" />
          <rect x="128" y="68" width="16" height="26" rx="3" fill="#3b3733" />
          <path d="M98 98 L108 156 L88 156 Z" fill="${tone}" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round" />
          <circle cx="72" cy="81" r="9" fill="${light}" opacity="0.65" />
        `;
      case 'device':
        return `
          <rect x="82" y="50" width="36" height="106" rx="18" fill="${tone}" stroke="${ink}" stroke-width="2.2" />
          <ellipse cx="100" cy="70" rx="14" ry="12" fill="${light}" stroke="${ink}" stroke-width="1.8" />
          <circle cx="100" cy="108" r="5" fill="${light}" opacity="0.85" />
          <circle cx="100" cy="124" r="4" fill="${light}" opacity="0.65" />
          <circle cx="100" cy="138" r="3" fill="${light}" opacity="0.5" />
        `;
      case 'pouch':
        return `
          <path d="M52 78 L148 78 L140 148 Q138 154 130 154 L70 154 Q62 154 60 148 Z" fill="${tone}" stroke="${ink}" stroke-width="2.2" />
          <line x1="56" y1="88" x2="144" y2="88" stroke="${ink}" stroke-width="1.8" stroke-dasharray="5 3" />
          <circle cx="132" cy="83" r="4" fill="${light}" stroke="${ink}" stroke-width="1.6" />
          <rect x="78" y="106" width="44" height="22" rx="3" fill="${light}" opacity="0.72" />
        `;
      case 'stationery':
        return `
          <rect x="54" y="88" width="56" height="58" rx="6" fill="${tone}" stroke="${ink}" stroke-width="2" />
          <path d="M54 114 L82 94 L110 114" fill="${light}" opacity="0.82" />
          <rect x="122" y="50" width="14" height="96" rx="4" fill="${light}" stroke="${ink}" stroke-width="2" />
          <path d="M122 146 L129 162 L136 146 Z" fill="${ink}" opacity="0.85" />
          <rect x="122" y="64" width="14" height="16" fill="${tone}" />
        `;
      case 'apparel':
        return `
          <path d="M74 58 L50 76 L62 100 L74 92 L74 156 L126 156 L126 92 L138 100 L150 76 L126 58 L112 66 Q100 76 88 66 Z" fill="${tone}" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round" />
          <line x1="100" y1="73" x2="100" y2="156" stroke="${light}" stroke-width="1.8" opacity="0.6" />
        `;
      case 'shoes':
        return `
          <path d="M46 126 Q66 126 84 96 L98 96 Q108 114 148 118 Q156 120 156 132 L156 140 Q156 146 148 146 L52 146 Q46 146 46 140 Z" fill="${tone}" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round" />
          <path d="M46 134 L156 134" stroke="${light}" stroke-width="3" opacity="0.7" />
          <path d="M98 110 Q114 102 124 114" stroke="${ink}" stroke-width="1.8" fill="none" />
        `;
      case 'accessory':
        return `
          <circle cx="80" cy="112" r="22" fill="none" stroke="${tone}" stroke-width="8" />
          <circle cx="80" cy="112" r="22" fill="none" stroke="${ink}" stroke-width="1.6" />
          <circle cx="122" cy="96" r="16" fill="${tone}" stroke="${ink}" stroke-width="1.8" />
          <circle cx="122" cy="96" r="6" fill="${light}" opacity="0.9" />
          <circle cx="118" cy="134" r="9" fill="${light}" stroke="${ink}" stroke-width="1.8" />
        `;
      default:
        return `
          <rect x="64" y="64" width="72" height="72" rx="10" fill="${tone}" stroke="${ink}" stroke-width="2" />
          <circle cx="100" cy="100" r="18" fill="${light}" opacity="0.75" />
        `;
    }
  }

  function renderProductArt(product) {
    if (product.imageUrl) {
      const fallback = encodeURIComponent(buildSvgString(product));
      return `<img class="product-photo" src="${escAttr(product.imageUrl)}" alt="${escAttr(product.name)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='data:image/svg+xml;charset=utf-8,${fallback}'" />`;
    }
    return buildSvgString(product);
  }

  function buildSvgString(product) {
    const tone = product.artTone || '#dcd4c8';
    const ink = '#3b3733';
    const label = escAttr(brandShort(product.brand));
    return `<svg class="product-art" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escAttr(product.name)}">
      <rect width="200" height="200" fill="#f5f1ea" />
      <circle cx="100" cy="106" r="64" fill="#ece6db" />
      ${shapeSvg(product.artType, tone, ink)}
      ${label ? `<text x="100" y="182" text-anchor="middle" font-size="11" font-family="Noto Sans TC, PingFang TC, sans-serif" letter-spacing="0.8" fill="#777069">${label}</text>` : ''}
    </svg>`;
  }

  window.renderProductArt = renderProductArt;
})();
