/*!
 * MOTORELLA — v2: the white theme
 * Runs after motorella-site.js on every Motorella page. In Webflow: Site settings > Custom code > Footer code,
 * right after the site script:
 *   <script src="https://cdn.jsdelivr.net/gh/Elijah-Tho/motorella-archive@site-1.6.67/motorella-v2.min.js" defer></script>
 *
 * - Arial everywhere.
 * - The header is no longer a bar: MENU (left), the m (middle) and the cart (right) float over the page, black over
 *   light and white over dark. MENU opens a frosted white panel of three columns (catalogue / archive / information).
 * - Shipping / Contact / Socials open a frosted white INFORMATION panel (tabs, OK), still draggable.
 * - The dropdown cart is white and opaque: bordered pictures, colour and size under each price, the total and the
 *   shipping line at the foot, a black Checkout. It still grows with what is in it.
 * - Shop: six columns (Julie Kegels proportions), a card's words show while it is pointed at and its pictures swipe; COLLECTION 01, the count and the filter stay put while the page scrolls
 *   (on a phone only the MOTORELLA / NULLWRK buttons and the filter stay). The fabric button is now a FILTER text
 *   menu doing the same three things (view, type, colour). MOTORELLA / NULLWRK pick a line: a card's line is its
 *   data-product-line (motorella when it has none), ready for Shopify's collections or tags later.
 * - Every product has its own page without a Webflow page each: /motorella-shop?product=<name-colour>. Pictures one
 *   under the other (side by side and swiped on a phone) with a square per picture to jump to it, the product's
 *   details beside them, a size chart in inches or centimetres, the other products' rail, then the footer and sign-up.
 * - A notice about cookies at the foot of the screen on a first visit (and again after a long while away).
 * - The collection pictures' panels (classic views) take the same white.
 * - Preferences > Expand: what a visitor can change about the site (the wordmark at the left, the tiles that stand up,
 *   the clothes that move, doors between pages, the lining, the seal, the tape). See "the experience".
 */
(function () {
  'use strict';
  if (window.__motorellaV2) return;
  if (!window.MOTORELLA_SITE && !/^\/motorella/.test(location.pathname)) return;
  window.__motorellaV2 = true;

  var P = {
    home: '/motorella-home', shop: '/motorella-shop', looks: '/motorella-looks', archive: '/motorella-archive',
    c01: '/motorella-archive-01', c01c: '/motorella-classic-01', landing: '/motorella-landing', ntf: '/motorella-nine-to-five',
    product: '/motorella-product', about: '/motorella-about', privacy: '/motorella-privacy-policy', terms: '/motorella-terms-of-service', returns: '/motorella-shipping-and-returns'
  };
  var path = location.pathname.replace(/\/+$/, '') || '/';
  // files kept next to this script in the repo (the same release), e.g. the product pages' photo
  var ME = (document.currentScript && document.currentScript.src) || '';
  var REPO = /^https:\/\/cdn\.jsdelivr\.net\/gh\/Elijah-Tho\/motorella-archive@[^/]+\//.exec(ME);
  var ASSETS = REPO ? REPO[0] : 'https://cdn.jsdelivr.net/gh/Elijah-Tho/motorella-archive@site-1.6.67/';
  var HERO = { src: ASSETS + 'motorella-product-photo.jpg', pos: '50% 68%' };
  var LANDING = path === P.landing || document.documentElement.hasAttribute('data-mtla-landing');
  var SHOP = !LANDING && (path === P.shop || !!document.querySelector('.product-grid'));
  var NARROW = 760;
  var CART_KEY = 'motorella_cart_v1';
  var CONSENT_KEY = 'motorella_consent_v1';
  var F = 'Arial,Helvetica,sans-serif';
  var INK = '#111';
  var HEX = { grey: '#8a8181', gray: '#8a8181', black: '#242121', white: '#ececec', blue: '#233feb', red: '#eb2365', brown: '#6b5444' };
  var MARK = '<svg viewBox="0 0 600 535" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M382.0 534.2 373.0 534.4 368.0 533.2 362.0 530.2 357.0 526.5 351.8 519.0 349.8 513.0 348.9 507.0 349.8 500.0 354.5 490.0 373.5 471.0 392.2 448.0 408.2 423.0 418.3 403.0 424.2 389.0 433.2 359.0 436.4 344.0 438.4 328.0 438.6 315.0 439.5 311.0 438.4 280.0 436.4 264.0 431.2 239.0 424.2 217.0 417.2 200.0 407.2 181.0 399.2 168.0 378.5 141.0 355.5 118.0 343.0 107.5 327.0 95.8 314.0 87.8 299.0 79.8 275.0 69.8 250.0 62.6 221.0 57.6 199.0 56.5 176.0 56.5 172.0 57.4 164.0 57.6 134.0 62.6 109.0 69.8 92.0 76.7 66.0 90.2 55.0 92.1 46.0 90.2 39.7 87.0 32.0 79.3 28.8 72.0 27.6 67.0 27.5 62.0 29.8 53.0 35.0 44.7 40.0 40.8 60.0 29.8 94.0 15.8 133.0 5.6 165.0 0.6 180.0 0.5 186.0 -0.5 505.0 -0.5 517.0 0.6 528.0 2.8 540.0 6.8 554.0 13.8 571.5 27.0 584.2 43.0 591.3 56.0 595.2 66.0 598.4 79.0 599.5 88.0 599.5 104.0 598.4 111.0 595.2 123.0 586.2 146.0 488.8 378.0 472.2 420.0 459.2 447.0 441.2 476.0 420.5 503.0 396.0 527.5 388.0 532.3 382.0 534.2Z M209.0 421.4 143.0 421.5 140.7 420.0 167.4 294.0 170.5 275.0 169.2 263.0 164.5 253.0 156.0 245.8 150.0 243.6 142.0 242.6 133.0 243.8 126.0 246.7 120.0 250.5 111.8 259.0 103.8 274.0 100.6 286.0 72.0 420.8 69.0 421.5 0.4 421.0 0.6 416.0 12.6 359.0 46.6 200.0 49.2 191.0 117.8 191.0 118.4 194.0 112.6 220.0 112.0 226.0 113.0 225.9 121.5 214.0 131.5 204.0 143.0 195.8 153.0 190.8 166.0 186.8 173.0 185.6 192.0 185.6 205.0 188.8 216.0 193.8 224.0 199.5 230.5 206.0 238.2 218.0 240.9 225.0 242.0 225.7 244.5 224.0 249.5 217.0 260.0 206.5 276.0 195.8 293.0 188.8 309.0 185.6 329.0 185.6 343.0 188.8 357.3 196.0 362.0 199.5 371.2 209.0 375.2 215.0 381.2 228.0 384.4 244.0 384.5 256.0 381.4 277.0 367.0 344.2 364.0 345.5 295.2 345.0 294.6 343.0 307.4 282.0 307.2 264.0 305.0 257.6 301.5 252.0 297.0 247.8 291.0 244.8 280.0 242.6 272.0 243.6 266.0 245.7 259.7 249.0 252.0 255.7 245.7 265.0 239.8 280.0 212.4 412.0 210.4 420.0 209.0 421.4Z"/></svg>';

  // ------------------------------------------------------------------------------------------------ helpers
  function el(tag, cls, parent, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }
  function btn(cls, parent, text) { var b = el('button', cls, parent, text); b.type = 'button'; return b; }
  function narrow() { return window.innerWidth <= NARROW; }
  function norm(s) { return (s || '').replace(/\s+/g, ' ').trim(); }
  function slugify(s) { return norm(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }
  function money(n) { return '$' + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function priceOf(s) { var m = /([\d.,]+)/.exec(s || ''); return m ? parseFloat(m[1].replace(/,/g, '')) || 0 : 0; }
  function usd(s) { s = norm(s); return s ? (/usd$/i.test(s) ? s : s + ' USD') : ''; }
  function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null'); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
  function samePath(href) { try { return new URL(href, location.href).pathname.replace(/\/+$/, '') === path; } catch (e) { return false; } }
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ------------------------------------------------------------------------------------------------ styles
  var PANEL_BG = 'rgba(249,249,249,.5)';   // (blurred panels: half see-through)
  var LIFT = 'box-shadow:none';   // (panels float with no drop shadow)
  var PANEL_BLUR = '-webkit-backdrop-filter:blur(9px) saturate(1.1);backdrop-filter:blur(9px) saturate(1.1)';
  var CSS = [
    // Arial everywhere (Webflow's styles and the page embeds included)
    'html.m2 body,html.m2 body *:not(svg):not(path){font-family:' + F + '!important}',
    // (the Site header laid out in Webflow shows how the header looks; on the live site the working one takes its place)
    'html.m2 .site-header{display:none!important}',
    // (stills that stand in, in the Designer, for what the pages draw live: the looks' figures, the archive's chairs)
    'html.m2 .look-still,html.m2 .archive-still{display:none!important}',
    'html.m2{--m2-ink:#111;--m2-soft:#6e6e6e;--m2-line:rgba(0,0,0,.12);--m2-title:#5f5a5a}',
    'html.m2:not(.m2-landing),html.m2:not(.m2-landing) body,html.m2 .shop-wrapper,html.m2 .shop-body{background-color:#fff!important}',
    'html.m2 .motorella-material,html.m2 .motorella-material-png{display:none!important}',
    'html.m2 .shop-header,html.m2 .sidebar{background-color:transparent!important}',
    'html.m2 .mh-soldout,html.m2 .mh-tip{background-color:rgba(255,255,255,.9)!important}',

    // ---- the header: no bar, three things floating over the page
    'html.m2 .mh{display:none!important}',
    '.m2h{position:fixed;left:0;right:0;top:0;z-index:1002;height:0;pointer-events:none;color:' + INK + ';-webkit-font-smoothing:antialiased}',
    '.m2h-menu,.m2h-logo,.m2h-cart{position:absolute;top:calc(14px + env(safe-area-inset-top,0px));pointer-events:auto;transition:color .35s ease}',
    '.m2h [data-ink=dark]{color:#fff}.m2h [data-ink=light]{color:' + INK + '}',
    '.m2h.is-menu .m2h-menu,.m2h.is-menu .m2h-logo{color:' + INK + '!important}',
    '.m2h-menu{left:38px;height:24px;padding:0;margin:0;background:none;border:0;cursor:pointer;font:400 11px/24px ' + F + ';letter-spacing:.02em;text-transform:uppercase;color:inherit}',
    '.m2h-menu span{text-decoration:none;text-underline-offset:2px;text-decoration-thickness:1px}',
    '.m2h-menu:hover span,.m2h.is-menu .m2h-menu span{text-decoration:underline}',
    '.m2h-logo{left:50%;width:18px;height:24px;margin-left:-9px;display:flex;align-items:center;justify-content:center;color:inherit;line-height:0}',
    '.m2h-logo svg{display:block;width:17px;height:auto}',
    '.m2h-cart{right:28px;height:24px;display:flex;align-items:center;color:inherit}',
    '.m2h-cart .header-cart{display:flex!important;align-items:center;gap:10px;position:static!important;margin:0!important;padding:0!important;transform:none!important;color:inherit}',
    '.m2h-cart .cart-toggle{font:400 11px/1 ' + F + '!important;letter-spacing:.02em!important;text-transform:uppercase;color:inherit!important;cursor:pointer}',
    '.m2h-cart .cart-toggle:hover{text-decoration:underline;text-underline-offset:2px}',
    // (the little cart keeps its own size: a 190px box of 20px pictures, 96px on a phone)
    '.m2h-cart .mini-cart-box{display:flex!important;align-items:stretch!important;width:190px!important;min-width:190px!important;max-width:190px!important;height:22px!important;min-height:22px!important;max-height:22px!important;',
    '  padding:0!important;margin:0!important;box-sizing:border-box!important;border:1px solid currentColor!important;border-color:color-mix(in srgb,currentColor 35%,transparent)!important;background:none!important;cursor:pointer;overflow:hidden!important}',
    '.m2h-cart .mini-cart-thumb{display:block!important;flex:none!important;width:20px!important;min-width:20px!important;max-width:20px!important;height:100%!important;min-height:100%!important;max-height:100%!important;padding:2px!important;margin:0!important;box-sizing:border-box!important;object-fit:contain!important;border-right:1px solid color-mix(in srgb,currentColor 18%,transparent)!important}',
    '.m2h-cart .mini-cart-plus{width:7px!important;height:7px!important;margin:0 8px!important;filter:var(--m2-plus,none)}',
    '.m2h-cart [data-ink=dark] .mini-cart-plus,.m2h-cart[data-ink=dark] .mini-cart-plus{--m2-plus:invert(1)}',
    // the menu panel
    '.m2m{position:fixed;left:28px;top:calc(12px + env(safe-area-inset-top,0px));z-index:1001;width:calc(50vw + 30px);min-height:410px;box-sizing:border-box;',
    '  padding:56px 10px 24px;background:' + PANEL_BG + ';' + PANEL_BLUR + ';' + LIFT + ';color:' + INK + ';',
    '  opacity:0;visibility:hidden;transform:translateY(-6px);filter:blur(4px);pointer-events:none;',
    '  transition:opacity .35s ease,transform .45s cubic-bezier(.2,.75,.15,1),filter .4s ease,visibility 0s linear .45s}',
    '.m2m.is-open{opacity:1;visibility:visible;transform:none;filter:none;pointer-events:auto;transition:opacity .35s ease,transform .45s cubic-bezier(.2,.75,.15,1),filter .4s ease,visibility 0s}',
    '.m2m-cols{display:grid;grid-template-columns:33% 31% 1fr;align-items:start}',
    '.m2m-col{display:flex;flex-direction:column;align-items:flex-start}',
    '.m2m-col + .m2m-col{padding-left:0}',
    '.m2m a,.m2m button{display:inline-block;padding:0;margin:0;background:none;border:0;cursor:pointer;color:' + INK + ';text-decoration:none;',
    '  font:400 11px/20px ' + F + ';letter-spacing:.02em;text-transform:uppercase;text-align:left;text-underline-offset:2px;text-decoration-thickness:1px}',
    '.m2m a:hover,.m2m button:hover,.m2m .is-here{text-decoration:underline}',
    '.m2m span{display:inline-block;font:400 11px/20px ' + F + ';letter-spacing:.02em;text-transform:uppercase;color:' + INK + '}',
    '.m2m .is-soon,.m2m .is-soon:hover{color:#a3a3a3;cursor:default;text-decoration:none}',
    '.m2m .m2m-gap{height:20px}',
    '.m2m-line{opacity:0;transform:translateY(-3px);transition:opacity .3s ease,transform .35s ease}',
    '.m2m.is-open .m2m-line{opacity:1;transform:none}',
    '@media (max-width:' + NARROW + 'px){',
    '  .m2m span{font-size:12px;line-height:25px}',
    '  .m2h-menu{left:16px}.m2h-cart{right:14px}.m2h-cart .mini-cart-box{width:96px!important;min-width:96px!important;max-width:96px!important}',
    '  .m2m{left:8px;right:8px;width:auto;min-height:0;padding:50px 12px 22px}',
    '  .m2m-cols{grid-template-columns:1fr;gap:20px}',
    '  .m2m a,.m2m button{font-size:12px;line-height:25px}',
    '}',

    // ---- the information panel
    'html.m2 .info-window{display:none!important}',
    '.m2i{position:fixed;z-index:1003;left:57.3vw;top:20.4vh;width:512px;height:405px;max-width:calc(100vw - 32px);max-height:calc(100vh - 32px);box-sizing:border-box;',
    '  display:flex;flex-direction:column;background:' + PANEL_BG + ';' + PANEL_BLUR + ';' + LIFT + ';color:' + INK + ';',
    '  opacity:0;visibility:hidden;transform:translateY(8px);filter:blur(5px);touch-action:none;-webkit-user-select:none;user-select:none;',
    '  transition:opacity .35s ease,transform .45s cubic-bezier(.2,.75,.15,1),filter .4s ease,visibility 0s linear .45s}',
    '.m2i.is-open{opacity:1;visibility:visible;transform:none;filter:none;transition:opacity .35s ease,transform .45s cubic-bezier(.2,.75,.15,1),filter .4s ease,visibility 0s}',
    '.m2i-head{padding:10px 14px 0;font:700 9px/1.4 ' + F + ';letter-spacing:.02em;text-transform:uppercase;cursor:grab}',
    '.m2i-tabs{display:flex;gap:9px;padding:21px 19px 0}',
    '.m2i-tabs button{padding:0;margin:0;background:none;border:0;cursor:pointer;font:700 11px/1 ' + F + ';letter-spacing:.06em;text-transform:uppercase;color:#7a7a7a;transition:color .2s ease}',
    '.m2i-tabs button:hover,.m2i-tabs button.is-on{color:' + INK + '}',
    '.m2i-body{flex:1 1 auto;min-height:0;margin:44px 34px 8px 54px;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;-webkit-user-select:text;user-select:text;',
    '  font:700 9px/1.75 ' + F + ';letter-spacing:.01em;text-transform:uppercase;color:#2a2a2a;transition:opacity .2s ease,filter .2s ease}',
    '.m2i-body.is-swap{opacity:0;filter:blur(3px)}',
    '.m2i-body a{color:inherit;text-decoration:underline;text-underline-offset:2px}',
    '.m2i-ok{align-self:flex-end;margin:0 18px 12px 0;padding:4px 0;background:none;border:0;cursor:pointer;font:400 10px/1 ' + F + ';letter-spacing:.04em;color:' + INK + '}',
    '.m2i-ok:hover{text-decoration:underline;text-underline-offset:2px}',
    '@media (max-width:' + NARROW + 'px){',
    '  .m2i{left:16px;right:16px;width:auto;top:50%;height:auto;max-height:72vh;max-height:72svh;transform:translateY(calc(-50% + 8px))}',
    '  .m2i.is-open{transform:translateY(-50%)}',
    '  .m2i-body{margin:26px 18px 8px;font-size:9.5px;max-height:48vh;max-height:48svh}',
    '}',

    // ---- the cart
    'html.m2 #motorella-cart{display:none!important}',
    '.m2c{position:fixed;z-index:1004;right:20px;top:calc(46px + env(safe-area-inset-top,0px));width:300px;max-width:calc(100vw - 24px);box-sizing:border-box;',
    '  height:var(--m2c-h,240px);max-height:calc(100vh - 66px);max-height:calc(100svh - 66px);display:flex;flex-direction:column;',
    '  background:' + PANEL_BG + ';' + PANEL_BLUR + ';' + LIFT + ';color:' + INK + ';opacity:0;visibility:hidden;transform:translateY(-8px);filter:blur(4px);',
    '  transition:opacity .35s ease,transform .35s ease,filter .4s ease,height .4s cubic-bezier(.22,.9,.32,1),visibility 0s linear .4s}',
    '.m2c.is-open{opacity:1;visibility:visible;transform:none;filter:none;transition:opacity .35s ease,transform .35s ease,filter .4s ease,height .4s cubic-bezier(.22,.9,.32,1),visibility 0s}',
    '.m2c-top{flex:none;padding:9px 11px 0;text-align:right;font:400 10px/1 ' + F + ';letter-spacing:.02em}',
    '.m2c-list{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:14px 11px 10px}',
    '.m2c-item{display:flex;gap:12px;margin:0 0 18px}',
    '.m2c-item:last-child{margin-bottom:0}',
    '.m2c-img{flex:none;width:78px;height:98px;box-sizing:border-box;border:1px solid #1a1a1a;padding:5px;object-fit:contain;background:transparent;display:block}',
    '.m2c-info{min-width:0;padding-top:1px;text-align:left}',
    '.m2c-title{font:400 10.5px/1.25 ' + F + ';letter-spacing:.01em;text-transform:uppercase;color:' + INK + '}',
    '.m2c-price{margin-top:5px;font:400 11px/1.2 ' + F + ';color:' + INK + '}',
    '.m2c-meta{margin-top:5px;font:400 8px/1.6 ' + F + ';letter-spacing:.03em;text-transform:uppercase;color:' + INK + '}',
    '.m2c-rm{margin-top:6px;padding:0;background:none;border:0;cursor:pointer;font:400 8px/1 ' + F + ';letter-spacing:.04em;text-transform:uppercase;color:#8a8a8a}',
    '.m2c-rm:hover{color:' + INK + ';text-decoration:underline;text-underline-offset:2px}',
    '.m2c-empty{padding:40px 0 10px;text-align:center;font:400 9px/1.5 ' + F + ';letter-spacing:.06em;text-transform:uppercase;color:#9a9a9a}',
    '.m2c-foot{flex:none;padding:10px 11px 10px}',
    '.m2c-go{display:block;width:240px;max-width:100%;height:18px;margin:0 auto 9px;padding:0;border:0;border-radius:0;background:#0d0d0d;color:#fff;cursor:pointer;',
    '  font:700 8px/18px ' + F + ';letter-spacing:.06em;text-transform:uppercase;transition:background-color .2s ease}',
    '.m2c-go:hover{background:#333}',
    '.m2c-go:disabled{background:#bdbdbd;cursor:default}',
    '.m2c-row{display:flex;justify-content:space-between;align-items:baseline;gap:10px;font:400 7.5px/1.3 ' + F + ';letter-spacing:.01em;color:' + INK + '}',
    '.m2c-row button{padding:0;margin:0;background:none;border:0;font:inherit;color:inherit;text-decoration:underline;text-underline-offset:1px;cursor:pointer}',
    '.m2c-total{text-transform:uppercase;white-space:nowrap}',
    '@media (max-width:' + NARROW + 'px){.m2c{right:10px;top:calc(44px + env(safe-area-inset-top,0px))}}',

    // ---- shop: the grid
    'html.m2.mh-shop .product-grid{grid-template-columns:repeat(6,minmax(0,1fr))!important;column-gap:clamp(12px,1.05vw,26px)!important;row-gap:clamp(20px,1.55vw,36px)!important;',
    // (its edges sit about 2.4% of the window in from each side, as Julie Kegels does; the page itself is padded 30px)
    '  width:auto!important;max-width:none!important;margin-left:calc(max(16px,2.36vw) - 30px)!important;margin-right:calc(max(16px,2.36vw) - 30px)!important;padding-top:0!important;grid-auto-rows:auto!important;grid-template-rows:none!important}',
    // (Webflow pins each card to a cell of its old eight-column grid: they flow freely in the new one)
    // (in Webflow the grid is laid out as a wrapping row of six, so the Designer shows it as here; here it is a grid)
    'html.m2.mh-shop .product-grid{display:grid!important}',
    'html.m2.mh-shop .product-grid > *{grid-area:auto!important;grid-column:auto!important;grid-row:auto!important;justify-self:stretch!important;align-self:start!important}',
    'html.m2.mh-shop .product-card{position:relative!important;min-width:0!important;width:auto!important;max-width:none!important;height:auto!important;align-items:center}',
    'html.m2.mh-shop .product-card .product-image{width:100%!important;height:auto!important;aspect-ratio:2/3;object-fit:contain!important;max-width:none!important;max-height:none!important;transform:none!important}',
    // (wide screens: the products pass straight under the header and the sidebar's words as they scroll, no band)
    '.m2-veil{display:none!important}',
    '@media (min-width:' + (NARROW + 1) + 'px){html.m2.mh-shop .sidebar{z-index:60!important}}',
    'html.m2.mh-shop .product-card{align-items:stretch!important}',
    'html.m2.mh-shop .product-card .product-meta,html.m2.mh-shop .product-card .product-price,html.m2.mh-shop .product-card .product-sizes{display:none!important}',
    '.m2-ci{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;width:100%;margin-top:12px;font:400 11px/16px ' + F + ';letter-spacing:0;color:' + INK + ';text-align:left}',
    // (the arrows over a card's picture: through its pictures, on a computer, while pointed at)
    // (a card's pictures are swiped through: a finger, a trackpad's sideways swipe or a mouse drag)
    'html.m2.mh-shop .product-card .product-image{touch-action:pan-y;-webkit-user-drag:none;user-select:none;-webkit-user-select:none}',
    // (the products come in one by one, blurred and fading, once the page is showing: see reveal())
    'html.m2.mh-shop .product-card.product-card.product-card.product-card:not(.m2-in){opacity:0!important;-webkit-filter:blur(12px)!important;filter:blur(12px)!important;transform:translateY(-28px)!important}',
    'html.m2.mh-shop .product-card{transition:opacity 450ms ease,filter 450ms ease,transform 450ms ease}',
    // (not in yet: hidden at once, with no fade of its own, so nothing shows before its turn)
    'html.m2.mh-shop .product-card.product-card.product-card.product-card:not(.m2-in){transition:none!important;animation:none!important}',
    // (one entrance, whatever filter the page opens with: the page's own filter marks its products with a quicker fade, which
    // would take the place of this one)
    'html.m2.mh-shop .product-card.m2-in:not(.mtla-fade-out){opacity:1!important;-webkit-filter:blur(0)!important;filter:blur(0)!important;transform:none!important;transition:opacity 450ms ease,filter 450ms ease,transform 450ms ease!important}',
    // (while a filter is choosing: the page's own all-out, all-in fade stands aside and glide() moves the products)
    'html.m2.m2-glide.mh-shop .product-card.m2-in{opacity:1!important;-webkit-filter:none!important;filter:none!important;transform:none!important;transition:none!important;animation:none!important}',
    'html.m2.mh-shop .product-card.m2-gone{visibility:hidden!important}',
    '.m2-ghost{position:fixed;z-index:1;margin:0;pointer-events:none}.m2-ghost img{position:absolute;margin:0;max-width:none}',
    // (the count: each figure on its own reel)
    '.m2-odo{display:inline-flex;height:var(--m2-lh,20px);overflow:hidden;vertical-align:top;font-variant-numeric:tabular-nums}',
    '.m2-odo-c{display:block;overflow:hidden;width:.5562em;transition:width .5s cubic-bezier(.2,.75,.15,1),opacity .4s ease}.m2-odo-c.is-none{width:0;opacity:0}',
    '.m2-odo-r{display:block;transition:transform .9s cubic-bezier(.2,.75,.15,1)}.m2-odo-r i{display:block;height:var(--m2-lh,20px);font-style:normal}',
    '.m2-odo-t{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}',
    // (the cart reminder, on a computer: smaller, its right edge under the cart's)
    'html.m2 .mh-note{background:rgba(246,246,247,.5)!important;box-shadow:none!important}',
    '@media (min-width:' + (NARROW + 1) + 'px){',
    '  html.m2 .mh-note{width:236px!important;left:auto!important;right:24px!important;gap:8px!important;padding:7px 10px 8px 7px!important;border-radius:12px!important}',
    '  html.m2 .mh-note-icon{width:24px!important;height:24px!important;border-radius:6px!important}',
    '  html.m2 .mh-note-head b{font-size:11px!important;line-height:14px!important}',
    '  html.m2 .mh-note-head span{font-size:9.5px!important;line-height:14px!important}',
    '  html.m2 .mh-note-msg{font-size:11px!important;line-height:14px!important}',
    '}',
    '@media (hover:hover) and (min-width:' + (NARROW + 1) + 'px){',
    '  html.m2.mh-shop .m2-ci{opacity:0;transition:opacity .2s ease}',
    '  html.m2.mh-shop .product-card:hover .m2-ci,html.m2.mh-shop .product-card:focus-within .m2-ci{opacity:1}',
    '}',
    '.m2-ci-l{min-width:0}',
    '.m2-ci-t{text-transform:uppercase;color:' + INK + '}',
    '.m2-ci-s{display:flex;flex-wrap:wrap;gap:0 8px;color:#8c8c8c}',
    '.m2-ci-s button{padding:0;margin:0;background:none;border:0;font:inherit;color:inherit;cursor:pointer;text-underline-offset:2px}',
    '@media (any-hover:hover){.m2-ci-s button:hover{color:' + INK + ';text-decoration:underline}}',
    '.m2-ci-s button.is-out{text-decoration:line-through;opacity:.7}',
    '@media (any-hover:hover){.m2-ci-s button.is-out:hover{text-decoration:underline;opacity:1}}',
    // ("- SOLD OUT", in grey after a sold-out product's name, wherever the name is shown)
    '.m2-so{color:#9b9b9b;font-weight:400;white-space:nowrap}',
    '.product-card.is-sold-out .product-image{cursor:pointer}',
    '@media (any-hover:hover){.product-card.is-sold-out .m2-ci-t{cursor:pointer;text-underline-offset:2px;text-decoration-thickness:1px}.product-card.is-sold-out .m2-ci-t:hover{text-decoration:underline}}',
    '.m2-ci-r{flex:none;text-align:right}',
    '.m2-ci-r div:last-child{color:' + INK + '}',
    'html.m2.mh-shop .product-card.m2-off,html.m2.mh-shop .product-card.m2-offc{display:none!important}',
    '@media (max-width:1100px){html.m2.mh-shop .product-grid{grid-template-columns:repeat(4,minmax(0,1fr))!important}}',
    '@media (max-width:' + NARROW + 'px){html.m2.mh-shop .product-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;column-gap:8px!important;row-gap:34px!important;margin-left:-12px!important;margin-right:-12px!important}',
    '  html.m2.mh-shop .product-card .product-image{aspect-ratio:4/5}',
    '  .m2-ci{margin-top:9px;font-size:9.5px;gap:8px}}',
    '.m2-none{grid-column:1/-1;padding:80px 0;text-align:center;font:400 10px/1.5 ' + F + ';letter-spacing:.08em;text-transform:uppercase;color:#9a9a9a}',
    // the sidebar: the old fabric button goes (its dots still do the work, out of sight)
    'html.m2 .mtla-toggle-bar{display:none!important}',
    'html.m2.mh-shop .products-count-row{align-items:center;column-gap:0!important;width:auto!important;white-space:nowrap}',
    'html.m2.mh-shop .products-count-row > [data-product-count]{margin-left:80px}',
    '.m2-lines{display:inline-flex;align-items:center;gap:12px;margin-left:22px}',
    '.m2-lines button,.m2-fbtn{padding:0;margin:0;background:none;border:0;cursor:pointer;font:400 8.5px/20px ' + F + ';letter-spacing:.06em;text-transform:uppercase;',
    '  color:var(--m2-title);text-underline-offset:2px;text-decoration-thickness:1px}',
    '.m2-lines button:hover,.m2-lines button.is-on,.m2-fbtn:hover,.m2-fbtn.is-open{text-decoration:underline}',
    '.m2-filter{position:relative;margin-top:6px}',
    '.m2-fbtn i{font-style:normal;margin-left:5px}',
    // (the filter panel: three tidy columns under the FILTER button; colours with a round swatch beside their names)
    '.m2-fmenu{position:absolute;left:0;top:calc(100% + 10px);z-index:60;box-sizing:border-box;padding:22px 26px 18px;background:' + PANEL_BG + ';' + PANEL_BLUR + ';' + LIFT + ';',
    '  opacity:0;visibility:hidden;transform:translateY(-4px);filter:blur(3px);transition:opacity .25s ease,transform .3s ease,filter .3s ease,visibility 0s linear .3s}',
    '.m2-fmenu.is-open{opacity:1;visibility:visible;transform:none;filter:none;transition:opacity .25s ease,transform .3s ease,filter .3s ease,visibility 0s}',
    '.m2-fcols{display:grid;grid-auto-flow:column;grid-auto-columns:max-content;column-gap:54px}',
    '.m2-flab{font:700 10px/14px ' + F + ';letter-spacing:.04em;text-transform:uppercase;color:' + INK + ';margin:0 0 12px}',
    '.m2-fopts{display:flex;flex-direction:column;align-items:flex-start}',
    '.m2-fopts button{display:inline-flex;align-items:center;gap:7px;padding:0;margin:0;background:none;border:0;cursor:pointer;font:400 10px/24px ' + F + ';letter-spacing:.02em;text-transform:uppercase;color:' + INK + ';text-underline-offset:3px;text-decoration-thickness:1px;white-space:nowrap}',
    '.m2-fopts button:hover,.m2-fopts button.is-on{text-decoration:underline}',
    '.m2-fgroup-col .m2-fopts{display:grid;grid-template-rows:repeat(5,auto);grid-auto-flow:column;grid-auto-columns:max-content;column-gap:30px}',
    '.m2-fsw{flex:none;width:7px;height:7px;border-radius:50%;background:var(--m2-sw,#8a8181);box-shadow:inset 0 0 0 1px rgba(0,0,0,.06)}',
    '.m2-fsw.is-light{box-shadow:inset 0 0 0 1px rgba(0,0,0,.22)}',
    '.m2-ffoot{display:flex;justify-content:space-between;align-items:center;gap:40px;margin-top:20px}',
    '.m2-ffoot button{padding:0;margin:0;background:none;border:0;cursor:pointer;font:400 10px/16px ' + F + ';letter-spacing:.02em;text-transform:uppercase;color:' + INK + ';text-underline-offset:3px;text-decoration-thickness:1px}',
    '.m2-ffoot button:hover{text-decoration:underline}',
    '.m2-ffoot .m2-freset{color:#a3a3a3}.m2-ffoot .m2-freset.is-live{color:' + INK + '}',
    '.m2-strip{display:none}',
    '@media (max-width:' + NARROW + 'px){',
    '  html.m2.mh-shop .sidebar .m2-lines,html.m2.mh-shop .sidebar .m2-filter{display:none}',
    '  .m2-strip{display:flex;position:sticky;top:calc(44px + env(safe-area-inset-top,0px));z-index:50;align-items:center;justify-content:space-between;',
    '    margin:0 -20px 18px;padding:0 20px;height:34px;background:none}',
    // (the strip's own frosted glass sits on a layer behind it: a blur on the strip itself would stop the filter panel
    // inside it from blurring the products, as a blurred box only sees what is behind its blurred parent)
    '  .m2-strip::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:rgba(255,255,255,.5);' + PANEL_BLUR + '}',
    '  .m2-strip .m2-lines{margin-left:0}',
    '  .m2-strip .m2-lines button,.m2-strip .m2-fbtn{font-size:10px}',
    '  .m2-strip .m2-filter{margin:0}',
    '  .m2-strip .m2-fmenu{left:auto;right:0;max-width:calc(100vw - 24px);padding:18px 18px 14px}',
    '  .m2-strip .m2-fcols{display:flex;flex-wrap:wrap;column-gap:30px;row-gap:18px}',
    '  .m2-strip .m2-fgroup-col{flex-basis:100%}',
    '  .m2-strip .m2-fgroup-col .m2-fopts{column-gap:22px}',
    '}',

    // ---- a product's own page
    'html.m2-pmode .shop-body,html.m2-pmode .sidebar,html.m2-pmode .m2-strip{display:none!important}',
    'html.m2-pmode #product-view,html.m2-pmode .motorella-material{display:none!important}',
    '.m2p{display:none;position:relative;background:#fff;color:' + INK + '}',
    'html.m2-pmode .m2p{display:block}',
    'html.m2-pmode .shop-wrapper{padding-top:0!important;padding-bottom:0!important;min-height:100vh}',
    // (the shop's own footer, © and the email sign-up, sits at the very bottom, level with the last line of the credits
    // and their photo)
    // (the same footer ends the shop's grid too, and the other pages, in a box of their own: .m2x)
    'html.m2-shopend .shop-wrapper{padding-bottom:0!important}',
    // (the grid's own room underneath goes, so the footer follows the last products closely)
    'html.m2-shopend .shop-body{padding-bottom:0!important}',
    'html.m2-shopend .product-grid{margin-bottom:0!important}',
    'html.m2-shopend .mtla-footer--shop,.m2x .mtla-footer--shop{position:absolute!important;left:0!important;right:0!important;top:auto!important;bottom:44px!important;width:auto!important;height:28px!important;padding:16px 0 0!important;margin:0!important;box-sizing:border-box!important;line-height:12px!important;text-align:center;z-index:2}',
    'html.m2-shopend .mtla-footer--shop .footer-form,.m2x .mtla-footer--shop .footer-form{top:auto!important;bottom:0!important;transform:none!important}',
    '.m2p-grid{display:grid;grid-template-columns:56vw 1fr;align-items:start}',
    '.m2p-gal{position:relative}',
    '.m2p-stack{display:flex;flex-direction:column;align-items:center;padding:0 0 40px 2vw}',
    '.m2p-shot{position:relative;width:100%;height:100vh;height:100svh;display:flex;align-items:center;justify-content:center;margin:0;padding:56px 0 8px;box-sizing:border-box}',
    '.m2p-shot img{display:block;max-width:min(100%,36vw);max-height:100%;width:auto;height:100%;object-fit:contain;-webkit-user-drag:none;opacity:0;filter:blur(10px);transition:opacity .6s ease,filter .7s ease}',
    '.m2p-shot img.is-in{opacity:1;filter:none}',
    '.m2p-dots{position:fixed;z-index:40;left:126px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:11px;transition:opacity .3s ease}',
    '.m2p-dots.is-gone{opacity:0;pointer-events:none}',
    '.m2p-dot{display:block;width:9px;height:9px;padding:0;margin:0;border:0;border-radius:0;cursor:pointer;background:var(--m2-sq,#8a8181);opacity:.28;transition:opacity .25s ease,transform .25s ease}',
    '.m2p-dot:hover{opacity:.6}.m2p-dot.is-on{opacity:1}',
    '.m2p-side{position:sticky;top:0;height:100vh;height:100svh;display:flex;align-items:center}',
    '.m2p-hero{margin:0 0 57px;padding:0;width:100%;aspect-ratio:376/186;overflow:hidden;background:transparent}',
    '.m2p-hero img{display:block;width:100%;height:100%;object-fit:cover;opacity:0;filter:blur(8px);transition:opacity .6s ease,filter .7s ease}',
    '.m2p-hero img.is-in{opacity:1;filter:none}',
    // (the Webflow blocks that only hold the product pages\' photos never show on the shop itself)
    'html.m2 .product-page-photo,html.m2 .product-card .product-hero{display:none!important}',
    '.m2p-info{width:376px;max-width:100%;margin-left:9.6vw;max-height:calc(100vh - 110px);overflow-y:auto;overscroll-behavior:contain;padding:6px 2px;scrollbar-width:none}',
    '.m2p-info::-webkit-scrollbar{display:none}',
    '.m2p-title{margin:0;font:700 16px/1.25 ' + F + ';letter-spacing:.01em;text-transform:uppercase;color:#2b2b2b}',
    '.m2p-price{margin-top:27px;font:400 13px/1 ' + F + ';color:' + INK + '}',
    '.m2p-ship{margin-top:6px;font:400 8.5px/1.2 ' + F + ';color:' + INK + '}',
    '.m2p-ship button,.m2p-link{padding:0;margin:0;background:none;border:0;cursor:pointer;font:inherit;color:inherit;text-decoration:underline;text-underline-offset:1px}',
    '.m2p-desc{margin:26px 0 0;max-width:330px;font:400 9.5px/1.2 ' + F + ';letter-spacing:.01em;text-transform:uppercase;color:' + INK + ';white-space:pre-line}',
    '.m2p-lab{margin-top:21px;font:400 9.5px/1 ' + F + ';text-transform:uppercase;color:' + INK + '}',
    '.m2p-sw{display:flex;gap:11px;margin-top:8px}',
    '.m2p-swatch{width:16px;height:16px;padding:0;margin:0;border:0;border-radius:0;outline:0;cursor:pointer;background:var(--m2-sq,#8a8181);opacity:.4;transition:opacity .25s ease}',
    '.m2p-swatch:hover,.m2p-swatch:focus-visible{opacity:.65}.m2p-swatch.is-on{opacity:1;cursor:default}',
    '.m2p-sizes{display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:11px}',
    '.m2p-sizes button,.m2p-add{padding:0;margin:0;background:none;border:0;cursor:pointer;font:400 9.5px/14px ' + F + ';text-transform:uppercase;color:' + INK + ';text-underline-offset:2px}',
    '.m2p-sizes button:hover,.m2p-sizes button.is-on{text-decoration:underline}',
    '.m2p-add{margin-top:22px;padding:2px 1px}',
    '.m2p-add:hover{text-decoration:underline}',
    '.m2p-msg{min-height:12px;margin-top:6px;font:400 8.5px/12px ' + F + ';letter-spacing:.04em;text-transform:uppercase;color:#8a8a8a;transition:opacity .25s ease}',
    '.m2p-more{display:flex;gap:16px;margin-top:10px}',
    '.m2p-more button{padding:0;margin:0;background:none;border:0;cursor:pointer;font:400 9.5px/14px ' + F + ';text-transform:uppercase;color:' + INK + ';text-underline-offset:2px}',
    '.m2p-more button:hover,.m2p-more button.is-on{text-decoration:underline}',
    '.m2p-fold{display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s cubic-bezier(.2,.75,.15,1)}',
    '.m2p-fold.is-open{grid-template-rows:1fr}',
    '.m2p-fold > div{min-height:0;overflow:hidden}',
    '.m2p-fold-in{padding-top:14px;opacity:0;filter:blur(4px);transition:opacity .3s ease,filter .35s ease}',
    '.m2p-fold.is-open .m2p-fold-in{opacity:1;filter:none;transition-delay:.1s}',
    // the size chart (inches or centimetres; a pointer on a box lights up its row and its column)
    '.m2sc-units{display:flex;justify-content:center;align-items:center;gap:8px;margin:0 0 9px;font:700 8.5px/1 ' + F + ';letter-spacing:.08em;text-transform:uppercase}',
    '.m2sc-units i{width:1px;height:9px;background:#c8c8c8}',
    '.m2sc-units button{padding:2px 0;margin:0;background:none;border:0;cursor:pointer;font:inherit;letter-spacing:inherit;text-transform:uppercase;color:#a8a8a8;transition:color .2s ease}',
    '.m2sc-units button.is-on,.m2sc-units button:hover{color:' + INK + '}',
    '.m2sc{display:grid;border-top:1px solid rgba(0,0,0,.55);border-left:1px solid rgba(0,0,0,.55);font:400 8.5px/1.2 ' + F + ';letter-spacing:.02em;color:' + INK + '}',
    '.m2sc div{display:flex;align-items:center;justify-content:center;min-height:24px;padding:3px 4px;text-align:center;box-sizing:border-box;',
    '  border-right:1px solid rgba(0,0,0,.55);border-bottom:1px solid rgba(0,0,0,.55);font-variant-numeric:tabular-nums;transition:background-color .15s ease}',
    '.m2sc .is-h{font-weight:700;font-size:7.5px;letter-spacing:.06em;text-transform:uppercase}',
    '.m2sc .is-l{justify-content:flex-start;text-align:left;padding-left:7px}',
    '.m2sc .is-hl{background:rgba(0,0,0,.045)}',
    '.m2sc .is-at{background:rgba(0,0,0,.1)}',
    '.m2sc-note{margin-top:9px;font:400 8px/1.5 ' + F + ';letter-spacing:.03em;text-transform:uppercase;color:#6e6e6e}',
    // the other products, then the footer
    '.m2p-rail{position:relative;padding:34px 0 40px;overflow:hidden}',
    '.m2p-rail-lab{padding:0 40px 18px;font:400 9.5px/1 ' + F + ';letter-spacing:.02em;text-transform:uppercase;color:' + INK + '}',
    '.m2p-rail-view{overflow-x:auto;overflow-y:hidden;scrollbar-width:none;-webkit-overflow-scrolling:touch}',
    '.m2p-rail-view::-webkit-scrollbar{display:none}',
    '@media (hover:hover) and (pointer:fine){.m2p-rail-view,.pv-rail-view{cursor:grab}.m2p-rail-view.is-drag,.pv-rail-view.is-drag{cursor:grabbing}.is-drag > * > .m2p-rail-item,.is-drag > * > .pv-rail-item{pointer-events:none}}',
    '.m2p-rail-item img,.pv-rail-item img{-webkit-user-drag:none;user-select:none}',
    '.m2p-rail-track{display:flex;width:max-content;gap:34px;padding:0 40px}',
    // (each one worded like a product in the shop: its name on the left, its colour and price on the right)
    '.m2p-rail-item{flex:none;display:flex;flex-direction:column;align-items:stretch;gap:0;width:180px;padding:0;margin:0;background:none;border:0;cursor:pointer;color:' + INK + ';text-align:left}',
    '.m2p-rail-item img{width:100%;height:216px;object-fit:contain;display:block;transition:transform .45s cubic-bezier(.22,.9,.32,1)}',
    '.m2p-rail-item:hover img{transform:scale(1.04)}',
    '.m2p-rail-ci{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-top:12px;font:400 11px/16px ' + F + ';letter-spacing:0;color:' + INK + '}',
    '.m2p-rail-ci b{min-width:0;font-weight:400;text-transform:uppercase}',
    '.m2p-rail-ci i{flex:none;font-style:normal;text-align:right}',
    '@media (any-hover:hover){.m2p-rail-item:hover .m2p-rail-ci b{text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px}}',
    // the sticky size + add on a phone
    '.m2p-bar{display:none}',
    '@media (max-width:' + NARROW + 'px){',
    '  .m2p-grid{display:block}',
    // (phones: the pictures swipe from one edge of the screen to the other)
    '  .m2p-gal{position:relative;width:100vw;margin-left:calc(50% - 50vw);margin-right:calc(50% - 50vw);padding-top:calc(48px + env(safe-area-inset-top,0px))}',
    '  .m2p-stack{flex-direction:row;align-items:stretch;padding:0;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch;height:66vh;height:66svh}',
    '  .m2p-stack::-webkit-scrollbar{display:none}',
    '  .m2p-shot{flex:0 0 100%;height:100%;padding:0;scroll-snap-align:center;scroll-snap-stop:always}',
    '  .m2p-shot img{height:100%;max-width:100%}',
    '  .m2p-dots{position:absolute;left:18px;top:calc(50% + 24px);gap:9px}',
    '  .m2p-dot{width:8px;height:8px}',
    '  .m2p-side{position:static;height:auto;display:block}',
    '  .m2p-info{width:auto;margin:0;max-height:none;overflow:visible;padding:30px 20px 10px}',
    '  .m2p-hero{margin-bottom:28px}',
    '  .m2p-price{margin-top:14px}',
    '  .m2p-add{margin-top:20px;font-size:10px;line-height:14px;padding:3px 6px 2px;background:rgba(24,24,28,.92);color:#fff;text-decoration:none!important}',
    '  .m2p-add:active{background:rgba(14,14,17,.96)}',
    // (phones: the rail runs from one edge of the screen to the other; its label and first product start in line
    // with the words above, --m2p-in being how far in the page sits)
    '  .m2p-rail{width:100vw;margin-left:calc(50% - 50vw);margin-right:calc(50% - 50vw)}',
    '  .m2p-rail-lab{padding:0 20px 14px calc(var(--m2p-in,0px) + 20px)}.m2p-rail-track{padding:0 calc(var(--m2p-in,0px) + 20px);gap:20px}',
    '  .m2p-rail-item{width:140px}.m2p-rail-item img{height:168px}',
    '  .m2p-rail-ci{margin-top:9px;font-size:9.5px;line-height:14px;gap:8px}',
    '  html.m2-pmode .shop-wrapper{padding-bottom:84px!important}',
    '  .m2p-bar{display:flex;flex-direction:column;gap:5px;position:fixed;z-index:950;left:14px;right:14px;bottom:calc(12px + env(safe-area-inset-bottom,0px))}',
    '  html:not(.m2-pmode) .m2p-bar{display:none}',
    '  .m2p-bar > button{display:block;width:100%;height:30px;margin:0;padding:0;border-radius:0;cursor:pointer;font:400 10.5px/30px ' + F + ';letter-spacing:.04em;text-transform:uppercase;text-align:center}',
    '  .m2p-bar-size{border:1px solid rgba(0,0,0,.2);background:rgba(255,255,255,.88);color:' + INK + ';' + PANEL_BLUR + '}',
    '  .m2p-bar-add{border:0;background:rgba(24,24,28,.82);color:#fff;' + PANEL_BLUR + '}',
    '  .m2p-bar-add:active{background:rgba(14,14,17,.92)}',
    '  .m2p-bar-opts{display:flex;flex-wrap:wrap;gap:5px;max-height:0;overflow:hidden;opacity:0;transition:max-height .35s cubic-bezier(.2,.75,.15,1),opacity .25s ease}',
    '  .m2p-bar.is-pick .m2p-bar-opts{max-height:140px;opacity:1}',
    '  .m2p-bar-opts button{flex:1 1 0;min-width:70px;height:30px;margin:0;padding:0 6px;border:1px solid rgba(0,0,0,.14);border-radius:0;background:rgba(255,255,255,.9);',
    '    color:' + INK + ';font:400 10px/28px ' + F + ';letter-spacing:.04em;text-transform:uppercase;cursor:pointer;' + PANEL_BLUR + '}',
    '  .m2p-bar-opts button.is-on{background:rgba(24,24,28,.82);border-color:transparent;color:#fff}',
    '}',

    // ---- the cookie notice
    '.m2k{position:fixed;z-index:1010;left:50%;bottom:calc(16px + env(safe-area-inset-bottom,0px));width:min(1210px,calc(100vw - 32px));box-sizing:border-box;',
    '  padding:16px 22px 18px;background:' + PANEL_BG + ';' + PANEL_BLUR + ';' + LIFT + ';color:' + INK + ';',
    '  opacity:0;visibility:hidden;transform:translate(-50%,14px);filter:blur(5px);',
    '  transition:opacity .45s ease,transform .55s cubic-bezier(.2,.75,.15,1),filter .45s ease,visibility 0s linear .55s}',
    '.m2k.is-open{opacity:1;visibility:visible;transform:translate(-50%,0);filter:none;transition:opacity .45s ease,transform .55s cubic-bezier(.2,.75,.15,1),filter .45s ease,visibility 0s}',
    '.m2k-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0 0 9px;margin:0 0 10px;border-bottom:1px solid rgba(0,0,0,.1)}',
    '.m2k-head b{font:700 10px/1 ' + F + ';letter-spacing:.08em;text-transform:uppercase}',
    '.m2k-x{width:22px;height:22px;padding:0;margin:0;background:none;border:0;cursor:pointer;font:400 16px/22px ' + F + ';color:#555}',
    '.m2k-x:hover{color:' + INK + '}',
    '.m2k p{margin:0 0 3px;max-width:1080px;font:400 10.5px/1.55 ' + F + ';color:#262626}',
    '.m2k p button{padding:0;margin:0;background:none;border:0;font:inherit;color:inherit;text-decoration:underline;text-underline-offset:2px;cursor:pointer}',
    '.m2k p a{color:inherit;text-decoration:underline;text-underline-offset:2px}',
    '.m2k-row{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:14px}',
    '.m2k-row span{display:flex;gap:10px}',
    '.m2k-row button{height:32px;padding:0 22px;margin:0;border:1px solid rgba(0,0,0,.55);border-radius:0;background:transparent;cursor:pointer;',
    '  font:700 9.5px/30px ' + F + ';letter-spacing:.08em;text-transform:uppercase;color:' + INK + ';transition:background-color .2s ease,color .2s ease}',
    '.m2k-row button:hover{background:rgba(0,0,0,.05)}',
    '.m2k-row .m2k-yes{background:#0d0d0d;border-color:#0d0d0d;color:#fff;min-width:150px}',
    '.m2k-row .m2k-yes:hover{background:#333}',
    '.m2k-prefs{display:grid;grid-template-rows:0fr;transition:grid-template-rows .4s cubic-bezier(.2,.75,.15,1)}',
    '.m2k.is-more .m2k-prefs{grid-template-rows:1fr}',
    '.m2k-prefs > div{min-height:0;overflow:hidden}',
    '.m2k-opts{display:flex;flex-wrap:wrap;gap:8px 26px;padding:12px 0 2px}',
    '.m2k-opts label{display:flex;align-items:center;gap:7px;cursor:pointer;font:400 9.5px/1 ' + F + ';letter-spacing:.06em;text-transform:uppercase}',
    '.m2k-opts input{width:12px;height:12px;margin:0;accent-color:#111}',
    '.m2k-opts small{font-size:8px;color:#8a8a8a;letter-spacing:.04em}',
    '@media (max-width:' + NARROW + 'px){',
    '  .m2k{left:12px;right:12px;width:auto;bottom:calc(12px + env(safe-area-inset-bottom,0px));padding:14px 14px 14px;transform:translateY(14px);max-height:80vh;overflow-y:auto}',
    '  .m2k.is-open{transform:none}',
    '  .m2k p{font-size:10px}',
    '  .m2k-row{flex-direction:column;align-items:stretch}',
    '  .m2k-row span{display:grid;grid-template-columns:1fr 1fr}',
    '  .m2k-row button{width:100%;padding:0 8px;min-width:0!important}',
    '}',

    // ---- a colour change on a product: its pictures blur out, the new colour's blur in
    '.m2p.m2p-swap .m2p-shot img{opacity:0!important;filter:blur(10px)!important;transition:opacity .22s ease,filter .22s ease!important}',
    // ---- the cart reminder keeps out of the way while the cart or the menu is open
    'html.m2 body:has(.m2c.is-open) .mh-note,html.m2 body:has(.m2m.is-open) .mh-note{opacity:0!important;pointer-events:none!important}',

    // ---- the end of the product view: the links and wordmark, then the Nullwrk credits
    'html.m2 .nullwrk-photo,html.m2.m2-doc .page-text{display:none!important}',
    '.m2-end{display:none}',
    'html.m2-shopend .m2-end{display:block;width:100vw;margin-left:calc(50% - 50vw);box-sizing:border-box}',
    '.m2x{position:relative;display:block;box-sizing:border-box;margin:0;padding:0;background:#fff;color:' + INK + ';z-index:2}',
    '.m2x .m2-end{display:block}',
    // (the © row in the shop footer's own lettering)
    '.m2x .m2x-row{font:400 10px/20px Arial,Helvetica,sans-serif;letter-spacing:.4px;color:#aeaeae;text-transform:none}',
    '.m2x .m2x-row a{color:inherit;text-decoration:none}',
    '.mtla-footer a{text-underline-offset:2px;transition:color .2s ease}.mtla-footer a:focus-visible,.mtla-footer a:active{color:' + INK + '!important;text-decoration:underline!important}@media (any-hover:hover){.mtla-footer a:hover{color:' + INK + '!important;text-decoration:underline!important}}',
    'html.m2-xend .mhome-foot{display:none!important}',
    // pages of one screen (the looks, the archive, a collection): they stay as they are, and the footer waits just
    // below the first screen. The page scrolls now, and what was pinned to the screen scrolls away with it
    '.m2x.m2x-tall{position:absolute;left:0;right:0;top:100vh;top:100svh}',
    'html.m2-tall{height:auto!important;min-height:100%!important;overflow-x:hidden!important;overflow-y:auto!important;overscroll-behavior:auto!important}',
    'html.m2-tall body{height:auto!important;min-height:100%!important;overflow:visible!important;overscroll-behavior:auto!important}',
    'html.m2-tall-looks .sidebar,html.m2-tall .lk-row,html.m2-tall .lk-backdrop,html.m2-tall .lk-panel,html.m2-tall .lk-return,' +
      'html.m2-tall .chair-stage,html.m2-tall.mtla-chairs-page .foot,html.m2-tall .chair-veil,html.m2-tall .chair-caption,' +
      'html.m2-tall .mc-stage,html.m2-tall .mc-ui,html.m2-tall .mc-panel,html.m2-tall .mc-veil,html.m2-tall .mc-view{position:absolute!important}',
    // (on the looks the row and its label sit inside the page's wrapper: it lets go of them, so they still measure
    // from the top of the page as they did from the screen)
    'html.m2-tall-looks .shop-wrapper,html.m2-tall-looks .shop-body{position:static!important}',
    // (phones: an up or down swipe on the chairs or the pictures scrolls the page; sideways still turns and pages)
    'html.m2-tall .mc-stage,html.m2-tall .chair-stage,html.m2-tall .chair-stage canvas{touch-action:pan-y!important}',
    '.m2f{display:flex;justify-content:space-between;align-items:flex-end;gap:40px;padding:80px 38px 0;box-sizing:border-box}',
    '.m2f-links{display:flex;flex-direction:column;align-items:flex-start}',
    '.m2f-links a,.m2f-links button{display:block;padding:0;margin:0;background:none;border:0;cursor:pointer;font:400 11px/20px ' + F + ';letter-spacing:.02em;text-transform:uppercase;text-align:left;color:' + INK + ';text-decoration:none;text-underline-offset:3px;text-decoration-thickness:1px}',
    '.m2f-links a:hover,.m2f-links button:hover,.m2f-links .is-here{text-decoration:underline}',
    '.m2f-mark{display:block;flex:none;width:clamp(150px,15vw,240px);margin:0 0 4px}',
    '.m2f-mark img{display:block;width:100%;height:auto}',
    '.m2n{display:block;padding:120px 38px 44px;box-sizing:border-box;color:' + INK + '}',
    '.m2n-text{max-width:620px;font:400 9.5px/1.3 ' + F + ';letter-spacing:.01em}',
    '.m2n-text p{margin:0 0 1.3em}',
    '.m2n-text b{font-weight:400}',
    '.m2n-text a{color:inherit;text-decoration:none;text-underline-offset:2px;text-decoration-thickness:1px}',
    '.m2n-text a:hover{text-decoration:underline}',
    '.m2n-tail{display:flex;align-items:flex-start}',
    // (a mark of no size at the end of the last line: it sits on the line the letters stand on)
    '.m2n-base{display:inline-block;width:0;height:0;margin:0;padding:0;vertical-align:baseline}',
    // (the photo keeps close to the words, by the size of the words: a few letters' room after the longest line)
    '.m2n-tail-text{flex:none;width:auto;margin-right:5.4em;white-space:nowrap}',
    '.m2n-tail-text p:last-child{margin-bottom:0}',
    // (as tall as those three groups: six lines and two gaps, 4:5)
    '.m2n-photo{flex:none;width:8.32em;height:10.4em;margin:0;padding:0;overflow:hidden;background:transparent}',
    '.m2n-photo img{display:block;width:100%;height:100%;object-fit:cover;opacity:0;filter:blur(8px);transition:opacity .6s ease,filter .7s ease}',
    '.m2n-photo img.is-in{opacity:1;filter:none}',

    // ---- the policy pages and About
    '.m2d{box-sizing:border-box;max-width:760px;padding:118px 38px 72px;color:' + INK + ';font:400 11.5px/1.5 ' + F + ';letter-spacing:.005em}',
    '.m2d-title{margin:0 0 36px;font:700 16px/1.25 ' + F + ';letter-spacing:.01em;text-transform:uppercase;color:#2b2b2b}',
    '.m2d-lead{margin:0 0 18px!important;font-weight:700}',
    '.m2d h2{margin:28px 0 8px;font:700 10.5px/15px ' + F + ';letter-spacing:.03em;text-transform:uppercase;color:' + INK + '}',
    '.m2d h2.m2d-group{margin-top:42px;font-size:12px}',
    '.m2d h2.m2d-group:first-child{margin-top:0}',
    '.m2d p{margin:0 0 12px}',
    '.m2d ul{margin:0 0 12px;padding:0;list-style:none}',
    '.m2d li{position:relative;margin:0 0 4px;padding-left:14px}',
    ".m2d li::before{content:'–';position:absolute;left:0}",
    '.m2d a{color:inherit;text-decoration:underline;text-underline-offset:2px;text-decoration-thickness:1px}',
    '.m2d-date{margin-top:36px!important;font-size:10px;letter-spacing:.02em;text-transform:uppercase;color:rgba(17,17,17,.5)}',
    '.m2d-name{letter-spacing:.06em}',
    'html.m2-doc .m2n{padding-top:70px;padding-bottom:70px}',
    // (with the © row under it, the credits end where the row stands, as on the other pages)
    'html.m2-doc .m2x .m2n{padding-bottom:44px}',
    '@media (max-width:' + NARROW + 'px){',
    '  .m2f{flex-direction:column;align-items:stretch;gap:36px;padding:48px 20px 0}',
    '  .m2f-mark{align-self:flex-end;width:150px}',
    '  .m2n{padding:80px 20px 36px}',
    // (phones: the © and sign-up row follows the credits, inside the page's margins)
    '  html.m2-shopend .shop-wrapper,.m2x{display:flex!important;flex-direction:column!important}',
    '  html.m2-shopend .m2-end,.m2x .m2-end{order:1}',
    '  html.m2-shopend .mtla-footer--shop,.m2x .mtla-footer--shop{order:2;position:relative!important;left:auto!important;right:auto!important;bottom:auto!important;width:auto!important;margin:0 0 24px!important;text-align:left}',
    '  html.m2-shopend .mtla-footer--shop .footer-form,.m2x .mtla-footer--shop .footer-form{right:0!important}',
    '  .m2d{padding:96px 20px 56px;font-size:11px}',
    '  html.m2-doc .m2n{padding-top:40px;padding-bottom:56px}',
    '  html.m2-doc .m2x .m2n{padding-bottom:36px}',
    '}',

    // ---- the looks page's panel: the blurred half-white of the other panels, square, no outline; the look's name in
    // bold capitals over its words, both reading from the left
    'html.m2 .lk-panel{background:' + PANEL_BG + '!important;' + PANEL_BLUR.replace(/;/g, '!important;') + '!important;border:0!important;border-radius:0!important;box-shadow:none!important;padding:18px 20px 16px!important;text-align:left!important}',
    'html.m2 .lk-panel-stack{display:block!important;place-items:start!important;justify-items:start!important;text-align:left!important;margin:0 0 12px!important;isolation:auto!important}',
    'html.m2 .lk-panel-eyebrow-glow{display:none!important}',
    'html.m2 .lk-panel-eyebrow-text{display:block!important;width:100%!important;margin:0!important;font:700 16px/1.25 ' + F + '!important;letter-spacing:.01em!important;text-transform:uppercase;text-align:left!important;color:#2b2b2b!important;white-space:normal!important}',
    'html.m2 .lk-panel-desc{font:400 9.5px/1.4 ' + F + '!important;letter-spacing:.01em!important;text-transform:uppercase;text-align:left!important;color:' + INK + '!important}',
    'html.m2 .lk-panel-desc a,html.m2 .lk-link{color:' + INK + '!important;text-decoration:underline!important;text-underline-offset:2px;text-decoration-thickness:1px;cursor:pointer}',

    // ---- the collection pictures' panels (classic views): the same white
    'html.m2 .mc-panel{background:rgba(252,252,252,0)!important}',
    'html.m2 .mc-panel.is-on{background:' + PANEL_BG + '!important;color:' + INK + '!important;-webkit-backdrop-filter:blur(9px) saturate(1.1)!important;backdrop-filter:blur(9px) saturate(1.1)!important}',
    'html.m2 .mc-panel{color:' + INK + '!important}',
    // (and worded like the product pages: the name in bold, small plain capitals under it, bold headings, no rules
    // between the parts, and Prev / Next as words rather than grey blocks)
    'html.m2 .mc-panel{width:320px}',
    'html.m2 .mc-p-in{padding:20px 22px 4px!important}',
    'html.m2 .mc-p-top{margin:0 0 26px!important}',
    'html.m2 .mc-p-back{gap:7px!important;padding:0!important;font:400 10px/14px ' + F + '!important;letter-spacing:.02em!important;color:' + INK + '!important;text-underline-offset:3px}',
    'html.m2 .mc-p-back:hover span{text-decoration:underline;text-decoration-thickness:1px}',
    'html.m2 .mc-p-back i{width:5px!important;height:5px!important;margin-left:1px!important}',
    'html.m2 .mc-p-idx{font:400 10px/14px ' + F + '!important;letter-spacing:.02em!important;color:rgba(17,17,17,.45)!important}',
    'html.m2 .mc-p-title{font:700 16px/1.25 ' + F + '!important;letter-spacing:.01em!important;color:#2b2b2b!important}',
    'html.m2 .mc-p-sub{margin:7px 0 0!important;font:400 9.5px/1.2 ' + F + '!important;letter-spacing:.02em!important;color:rgba(17,17,17,.5)!important}',
    'html.m2 .mc-p-sec{border-top:0!important;padding:0!important;margin-top:24px}',
    'html.m2 .mc-p-label{margin:0 0 9px!important;font:700 10px/14px ' + F + '!important;letter-spacing:.04em!important;color:' + INK + '!important}',
    'html.m2 .mc-p-text{font:400 9.5px/1.35 ' + F + '!important;letter-spacing:.01em!important;text-transform:uppercase;color:' + INK + '!important}',
    'html.m2 .mc-p-list{gap:0!important}',
    'html.m2 .mc-p-list li{gap:12px!important;font:400 10px/18px ' + F + '!important;letter-spacing:.02em!important;color:' + INK + '!important}',
    'html.m2 .mc-p-list b{width:16px!important;font:400 9px/18px ' + F + '!important;letter-spacing:0!important;color:rgba(17,17,17,.4)!important}',
    'html.m2 .mc-p-rows{gap:0 18px!important;font:400 10px/18px ' + F + '!important;letter-spacing:.02em!important}',
    'html.m2 .mc-p-rows dt{padding:0!important;font:400 9px/18px ' + F + '!important;letter-spacing:.02em!important;color:rgba(17,17,17,.45)!important}',
    'html.m2 .mc-p-rows dd{color:' + INK + '!important}',
    'html.m2 .mc-p-nav{display:flex!important;justify-content:space-between;gap:0!important;padding:24px 22px 20px}',
    'html.m2 .mc-p-nav button{height:auto!important;padding:0!important;background:none!important;font:400 10px/14px ' + F + '!important;letter-spacing:.02em!important;text-indent:0!important;color:' + INK + '!important;text-underline-offset:3px}',
    '@media (any-hover:hover){html.m2 .mc-p-nav button:hover:not(:disabled){text-decoration:underline;text-decoration-thickness:1px}}',
    'html.m2 .mc-p-nav button:disabled{color:rgba(17,17,17,.3)!important;opacity:1!important}',
    '@media (max-width:' + NARROW + 'px){',
    '  html.m2 .mc-panel{width:auto}',
    '  html.m2 .mc-p-in{padding:16px 16px 2px!important}',
    '  html.m2 .mc-p-top{margin-bottom:18px!important}',
    '  html.m2 .mc-p-title{font-size:14px!important}',
    '  html.m2 .mc-p-sec{margin-top:18px}',
    '  html.m2 .mc-p-nav{padding:18px 16px 16px}',
    '}',
    '@media (prefers-reduced-motion: reduce){.m2m,.m2i,.m2c,.m2k,.m2p-shot img{transition:none!important}}'
  ].join('\n');

  // ------------------------------------------------------------------------------------------------ the cart
  var Cart = {
    all: function () {
      if (window.MotorellaCartStore) return window.MotorellaCartStore.getAll();
      var v = store(CART_KEY);
      return Array.isArray(v) ? v : [];
    },
    add: function (item) {
      var it;
      if (window.MotorellaCartStore) {
        it = window.MotorellaCartStore.add(item);
        // (the shop's store keeps only its own fields: the colour is put on the same item, then saved)
        if (it && item.color) {
          it.color = item.color;
          var saved = store(CART_KEY);
          if (Array.isArray(saved)) {
            saved.forEach(function (x) { if (String(x.cartId) === String(it.cartId)) x.color = item.color; });
            store(CART_KEY, saved);
          }
        }
      } else {
        var list = Cart.all();
        it = { cartId: Date.now() + '-' + Math.random().toString(36).slice(2, 7), id: item.id || '', title: item.title || '',
          price: item.price || '', image: item.image || '', size: item.size || '', color: item.color || '' };
        list.push(it);
        store(CART_KEY, list);
      }
      Cart.changed();
      return it;
    },
    remove: function (id) {
      if (window.MotorellaCartStore) window.MotorellaCartStore.remove(id);
      else store(CART_KEY, Cart.all().filter(function (x) { return String(x.cartId) !== String(id); }));
      Cart.changed();
    },
    changed: function () {
      // the header's thumbnails (the site script draws them on other pages): told through the storage event they listen to
      try { window.dispatchEvent(new StorageEvent('storage', { key: CART_KEY })); } catch (e) {}
      document.dispatchEvent(new CustomEvent('m2:cart'));
    }
  };
  // the colour of a cart line: its own, or else that of the shop card it came from
  function colourOf(item) {
    if (item.color) return item.color;
    var m = /-(grey|gray|black|white|blue|red|brown)$/.exec(item.id || '');
    return m ? m[1] : '';
  }

  var cartUI = null;
  function cart() {
    var panel = el('div', 'm2c');
    panel.id = 'm2-cart';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Cart');
    var top = el('div', 'm2c-top', panel);
    var list = el('div', 'm2c-list', panel);
    var foot = el('div', 'm2c-foot', panel);
    var go = btn('m2c-go', foot, 'Checkout');
    var row = el('div', 'm2c-row', foot);
    var shipLine = el('div', '', row);
    var ship = btn('', shipLine, 'Shipping');
    shipLine.appendChild(document.createTextNode(' and tax calculated at checkout'));
    var total = el('div', 'm2c-total', row);
    document.body.appendChild(panel);

    function render() {
      var items = Cart.all();
      top.textContent = 'CART(' + items.length + ')';
      list.innerHTML = '';
      var sum = 0;
      if (!items.length) el('div', 'm2c-empty', list, 'Your cart is empty');
      items.forEach(function (it) {
        sum += priceOf(it.price);
        var r = el('div', 'm2c-item', list);
        var im = el('img', 'm2c-img', r);
        im.src = it.image || '';
        im.alt = '';
        var info = el('div', 'm2c-info', r);
        el('div', 'm2c-title', info, it.title || '');
        el('div', 'm2c-price', info, usd(it.price));
        var meta = el('div', 'm2c-meta', info);
        var col = colourOf(it);
        if (col) el('div', '', meta, 'Colour: ' + col);
        if (it.size) el('div', '', meta, 'Size: ' + it.size);
        var rm = btn('m2c-rm', info, 'Remove');
        rm.addEventListener('click', function (e) { e.stopPropagation(); Cart.remove(it.cartId); });
      });
      total.textContent = 'Total: ' + money(sum) + ' USD';
      go.disabled = !items.length;
      size();
    }
    // the cart grows with what is in it and shrinks again as things are removed (to most of the screen; past that it
    // scrolls inside). The list is measured at its own height, not the panel's: a stretched list never reads smaller.
    function size() {
      var keep = list.style.cssText;
      list.style.flex = 'none';
      list.style.height = 'auto';
      var lh = list.offsetHeight;
      list.style.cssText = keep;
      var h = top.offsetHeight + lh + foot.offsetHeight;
      panel.style.setProperty('--m2c-h', Math.max(220, Math.ceil(h)) + 'px');
    }
    function open(on) {
      if (on === undefined) on = !panel.classList.contains('is-open');
      if (on) { render(); place(); }
      panel.classList.toggle('is-open', on);
    }
    function place() {
      var a = document.querySelector('.m2h-cart');
      if (!a || narrow()) { panel.style.removeProperty('right'); return; }
      var r = a.getBoundingClientRect();
      panel.style.right = Math.max(10, Math.round(window.innerWidth - r.right - 8)) + 'px';
    }
    go.addEventListener('click', function (e) {
      e.stopPropagation();
      if (typeof window.MotorellaCheckout === 'function') window.MotorellaCheckout(Cart.all());
    });
    ship.addEventListener('click', function (e) { e.stopPropagation(); open(false); info.open('shipping'); });
    // the cart opens from CART or its row of pictures (the page's and the site script's own handlers stand down)
    window.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('[data-cart-toggle]');
      if (t) { e.preventDefault(); e.stopImmediatePropagation(); open(); return; }
      if (panel.classList.contains('is-open') && !panel.contains(e.target)) {
        // (on a computer the cart stays open while the menu is opened, used or closed)
        if (!narrow() && e.target.closest && e.target.closest('.m2h-menu,.m2m')) return;
        open(false);
      }
    }, true);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') open(false); });
    document.addEventListener('m2:cart', render);
    window.addEventListener('storage', function (e) { if (e.key === CART_KEY) render(); });
    if (window.MotorellaCartStore && window.MotorellaCartStore.onChange) window.MotorellaCartStore.onChange(render);
    window.addEventListener('resize', function () { if (panel.classList.contains('is-open')) { place(); size(); } });
    render();
    cartUI = { open: open, render: render };
    window.MotorellaCartOpen = function () { open(true); };
  }

  // ------------------------------------------------------------------------------------------------ the information panel
  var info = (function () {
    var panel, body, tabs = {}, now = '', src = null;
    var NAMES = { shipping: 'Shipping', contact: 'Contact', socials: 'Socials' };
    function texts() {
      if (src) return Promise.resolve(src);
      var w = document.querySelector('.info-window');
      var pick = function (root) {
        var q = function (s) { var e = root.querySelector(s); return e ? e.innerHTML : ''; };
        return {
          shipping: q('.shipping-scroll') || q('.shipping-content'),
          contact: q('.contact-content-text') || q('.contact-content'),
          socials: q('.socials-content-text') || q('.socials-content')
        };
      };
      if (w) return Promise.resolve(src = pick(w));
      return fetch(P.home, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
        var d = new DOMParser().parseFromString(h, 'text/html');
        var x = d.querySelector('.info-window');
        return (src = x ? pick(x) : { shipping: '', contact: '', socials: '' });
      }).catch(function () { return { shipping: '', contact: '', socials: '' }; });
    }
    // only the words and line breaks of the text from Webflow are kept; e-mail addresses and handles become links
    function clean(html) {
      var d = document.createElement('div');
      d.innerHTML = html || '';
      var out = [];
      (function walk(n) {
        for (var c = n.firstChild; c; c = c.nextSibling) {
          if (c.nodeType === 3) out.push({ t: c.nodeValue });
          else if (c.nodeName === 'BR') out.push({ br: 1 });
          else if (c.nodeType === 1) { walk(c); if (/^(DIV|P|LI)$/.test(c.nodeName)) out.push({ br: 1 }); }
        }
      })(d);
      var frag = document.createDocumentFragment();
      out.forEach(function (o) {
        if (o.br) { frag.appendChild(document.createElement('br')); return; }
        var parts = o.t.split(/([\w.+-]+@[\w-]+\.[\w.]+)/);
        parts.forEach(function (p, i) {
          if (!p) return;
          if (i % 2) { var a = document.createElement('a'); a.href = 'mailto:' + p; a.textContent = p; frag.appendChild(a); }
          else frag.appendChild(document.createTextNode(p));
        });
      });
      return frag;
    }
    function build() {
      panel = el('div', 'm2i');
      panel.setAttribute('role', 'dialog');
      panel.setAttribute('aria-label', 'Information');
      el('div', 'm2i-head', panel, 'Information');
      var row = el('div', 'm2i-tabs', panel);
      Object.keys(NAMES).forEach(function (k) {
        var b = btn('', row, NAMES[k]);
        b.addEventListener('click', function (e) { e.stopPropagation(); show(k); });
        tabs[k] = b;
      });
      body = el('div', 'm2i-body', panel);
      var ok = btn('m2i-ok', panel, 'OK');
      ok.addEventListener('click', function (e) { e.stopPropagation(); close(); });
      document.body.appendChild(panel);
      drag();
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    }
    function show(k) {
      now = k;
      Object.keys(tabs).forEach(function (t) { tabs[t].classList.toggle('is-on', t === k); });
      body.classList.add('is-swap');
      texts().then(function (s) {
        setTimeout(function () {
          body.innerHTML = '';
          body.appendChild(clean(s[k]));
          body.scrollTop = 0;
          body.classList.remove('is-swap');
        }, panel.classList.contains('is-open') ? 160 : 0);
      });
    }
    function open(k) {
      if (!panel) build();
      // pressing the tab that is already up closes it again (a toggle)
      if (panel.classList.contains('is-open') && now === k) { close(); return; }
      show(k);
      panel.classList.add('is-open');
    }
    function close() { if (panel) panel.classList.remove('is-open'); }
    function drag() {
      var d = null;
      panel.addEventListener('pointerdown', function (e) {
        if (e.button > 0 || narrow() || e.target.closest('button,a,.m2i-body')) return;
        e.preventDefault();
        var r = panel.getBoundingClientRect();
        d = { x: e.clientX - r.left, y: e.clientY - r.top, id: e.pointerId };
        panel.style.left = r.left + 'px';
        panel.style.top = r.top + 'px';
        try { panel.setPointerCapture(e.pointerId); } catch (err) {}
      });
      panel.addEventListener('pointermove', function (e) {
        if (!d || e.pointerId !== d.id) return;
        var r = panel.getBoundingClientRect();
        panel.style.left = Math.max(-r.width + 60, Math.min(window.innerWidth - 60, e.clientX - d.x)) + 'px';
        panel.style.top = Math.max(0, Math.min(window.innerHeight - 40, e.clientY - d.y)) + 'px';
      });
      var end = function () { d = null; };
      panel.addEventListener('pointerup', end);
      panel.addEventListener('pointercancel', end);
    }
    // the old window, wherever something on a page still opens it, hands over to this one
    function watchOld() {
      if (!('MutationObserver' in window)) return;
      var seen = new WeakSet();
      var hook = function (w) {
        if (seen.has(w)) return;
        seen.add(w);
        new MutationObserver(function () {
          if (w.style.display && w.style.display !== 'none') {
            var k = ['shipping', 'contact', 'socials'].filter(function (t) { var c = w.querySelector('.' + t + '-content'); return c && c.style.display === 'block'; })[0] || 'shipping';
            w.style.display = 'none';
            open(k);
          }
        }).observe(w, { attributes: true, attributeFilter: ['style'] });
      };
      [].forEach.call(document.querySelectorAll('.info-window'), hook);
      new MutationObserver(function (ms) {
        ms.forEach(function (m) { [].forEach.call(m.addedNodes, function (n) { if (n.nodeType === 1 && n.classList.contains('info-window')) hook(n); }); });
      }).observe(document.body, { childList: true });
    }
    return { open: open, close: close, watchOld: watchOld };
  })();
  window.MotorellaInfo = info.open;

  // ------------------------------------------------------------------------------------------------ the header
  var H = {};
  var NAV = [
    [
      { label: 'Catalogue', href: P.shop, kind: 'all' },
      { label: 'Tops', href: P.shop + '?type=tops', type: 'tops' },
      { label: 'Shoes', href: P.shop + '?type=shoes', type: 'shoes' }
    ],
    [
      { label: 'Archive', href: P.archive },
      { label: 'Collection 01', href: P.c01c },
      { label: 'Nine to Five', soon: true },
      { label: 'Black Mesa', soon: true },
      { label: 'Consumer', soon: true },
      { gap: true },
      { label: 'Looks', href: P.looks }
    ],
    [
      { label: 'Shipping', info: 'shipping' },
      { label: 'Contact', info: 'contact' },
      { label: 'Socials', info: 'socials' }
    ]
  ];
  // the menu's links as laid out in Webflow (the Site header component's "Menu links": one column after another; a
  // link to #shipping, #contact or #socials opens the information window; .site-menu-soon is a name not yet linked;
  // .site-menu-gap is a line's space)
  function menuFromWebflow() {
    var cols = document.querySelectorAll('.site-header .site-menu-col');
    if (!cols.length) return;
    var list = [].map.call(cols, function (c) {
      return [].map.call(c.children, function (n) {
        if (n.classList.contains('site-menu-gap')) return { gap: true };
        var label = norm(n.textContent);
        if (!label) return null;
        if (n.classList.contains('site-menu-soon')) return { label: label, soon: true };
        var href = n.getAttribute('href') || '#';
        var inf = (href.match(/^#(shipping|contact|socials)$/) || [])[1];
        if (inf) return { label: label, info: inf };
        var it = { label: label, href: href };
        var bare = href.replace(/[?#].*$/, '').replace(/\/+$/, '');
        var tm = href.match(/[?&]type=([^&#]+)/);
        if (bare === P.shop) { if (tm) it.type = tm[1]; else if (!/[?&]product=/.test(href)) it.kind = 'all'; }
        return it;
      }).filter(Boolean);
    }).filter(function (c) { return c.length; });
    if (list.length) NAV = list;
  }
  function header() {
    menuFromWebflow();
    var h = (H.root = el('div', 'm2h'));
    var menu = (H.menu = btn('m2h-menu', h));
    el('span', '', menu, 'Menu');
    menu.setAttribute('aria-expanded', 'false');
    var logo = el('a', 'm2h-logo', h);
    logo.href = P.home;
    logo.setAttribute('aria-label', 'Motorella home');
    logo.innerHTML = MARK;
    var slot = (H.cart = el('div', 'm2h-cart', h));
    var hc = document.querySelector('.mh .header-cart') || document.querySelector('.header-cart');
    if (hc) slot.appendChild(hc);
    // (the home page opens with white words over its photo. Coming from a page of the site where they were black, they
    // start black and turn white as before: the small script in the site's head code decides which, before the first
    // paint, and says so with .mh-white on <html>; how they looked on leaving a page is noted for it here)
    if (document.documentElement.classList.contains('mh-white')) [menu, logo, slot].forEach(function (n) { n.setAttribute('data-ink', 'dark'); });
    window.addEventListener('pagehide', function () { try { sessionStorage.setItem('m2_ink', menu.getAttribute('data-ink') || 'light'); } catch (e) {} });

    var m = (H.panel = el('div', 'm2m'));
    m.setAttribute('role', 'dialog');
    m.setAttribute('aria-label', 'Menu');
    var cols = el('div', 'm2m-cols', m);
    var k = 0;
    NAV.forEach(function (col) {
      var c = el('div', 'm2m-col', cols);
      col.forEach(function (it) {
        if (it.gap) { el('div', 'm2m-gap', c); return; }
        var line = el('div', 'm2m-line', c);
        line.style.transitionDelay = (0.04 + 0.025 * k++) + 's';
        if (it.soon) { var s = el('span', 'is-soon', line, it.label); s.title = 'Coming soon'; return; }
        if (it.info) {
          var b = btn('', line, it.label);
          b.addEventListener('click', function (e) { e.stopPropagation(); setMenu(false); info.open(it.info); });
          return;
        }
        var a = el('a', '', line, it.label);
        a.href = it.href;
        var here = samePath(it.href) && (it.type ? location.search.indexOf('type=' + it.type) >= 0 : it.kind === 'all' ? !/type=|product=/.test(location.search) : true);
        if (here) a.classList.add('is-here');
        if (SHOP && (it.type || it.kind === 'all')) {
          a.addEventListener('click', function (e) {
            e.preventDefault();
            setMenu(false);
            if (shopApi) shopApi.showGrid(it.type || null);
          });
        }
      });
    });
    document.body.appendChild(m);
    document.body.appendChild(h);

    menu.addEventListener('click', function (e) { e.stopPropagation(); setMenu(!h.classList.contains('is-menu')); });
    document.addEventListener('click', function (e) {
      if (h.classList.contains('is-menu') && !m.contains(e.target) && !h.contains(e.target) && !(!narrow() && e.target.closest && e.target.closest('.m2c'))) setMenu(false);
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
    window.addEventListener('scroll', ink, { passive: true });
    window.addEventListener('resize', ink);
    ink();
    setTimeout(ink, 400);
    setTimeout(ink, 1500);
  }
  function setMenu(on) {
    if (!H.root) return;
    H.root.classList.toggle('is-menu', !!on);
    H.panel.classList.toggle('is-open', !!on);
    H.menu.setAttribute('aria-expanded', on ? 'true' : 'false');
    ink();
  }
  // black over light, white over dark: what sits under each of the three is read from the page's sections
  // (marked data-mh-theme="dark" or "light" by the site script and in Webflow)
  var inkT = 0;
  function ink() {
    cancelAnimationFrame(inkT);
    inkT = requestAnimationFrame(function () {
      if (!H.root) return;
      if (cutHeader()) return;
      [H.menu, H.root.querySelector('.m2h-logo'), H.cart].forEach(function (n) {
        if (!n) return;
        var r = n.getBoundingClientRect();
        var x = r.left + r.width / 2, y = r.top + r.height / 2;
        H.root.style.visibility = 'hidden';
        // (the first thing under it that belongs to the page or to one of its panels: a browser's own overlay does not count)
        var under = null, all = document.elementsFromPoint(x, y);
        for (var i = 0; i < all.length && !under; i++) if (all[i].closest('[data-mh-theme],.m2m,.m2c,.m2i,.m2k,.m2s')) under = all[i];
        H.root.style.visibility = '';
        var t = 'light';
        var s = under && under.closest('[data-mh-theme]');
        if (s && (s === document.body || s === document.documentElement || under.closest('.m2m,.m2c,.m2i,.m2k,.m2s'))) s = null;
        if (under && !s && under.closest('.m2m,.m2c,.m2i,.m2k,.m2s')) { n.setAttribute('data-ink', 'light'); return; }
        if (s) t = s.getAttribute('data-mh-theme') === 'dark' ? 'dark' : 'light';
        else if (document.body.getAttribute('data-mh-theme') === 'dark') t = 'dark';
        n.setAttribute('data-ink', t);
      });
    });
  }

  // ------------------------------------------------------------------------------------------------ shop
  var shopApi = null;
  function shop() {
    var grid = document.querySelector('.product-grid');
    var sidebar = document.querySelector('.sidebar');
    if (!grid) return;
    var cards = function () { return [].slice.call(grid.querySelectorAll('.product-card')); };
    // each card remembers its flat picture before the view filter swaps pictures round
    cards().forEach(function (c) {
      var im = c.querySelector('.product-image');
      if (im && !c.__m2flat) c.__m2flat = c.getAttribute('data-product-image-flat') || im.getAttribute('src') || '';
    });

    // ---- MOTORELLA / NULLWRK
    var line = '';
    function lineOf(c) { return (c.getAttribute('data-product-line') || 'motorella').toLowerCase(); }
    var lineSets = [];
    function linesUI(parent) {
      var w = el('div', 'm2-lines', parent);
      var bs = ['motorella', 'nullwrk'].map(function (n) {
        var b = btn('', w, n.toUpperCase());
        b.setAttribute('aria-pressed', 'false');
        b.addEventListener('click', function (e) { e.stopPropagation(); setLine(line === n ? '' : n); });
        return { n: n, b: b };
      });
      lineSets.push(bs);
      arcs();
      return w;
    }
    // (the arc, small, to the left of NULLWRK, always. The words keep their underline, under the pointer and while chosen)
    function arcs() {
      lineSets.forEach(function (bs) {
        var b = bs[1].b;
        if (!b.querySelector('.m2-arc')) b.insertAdjacentHTML('afterbegin', arcSvg('m2-arc'));
      });
    }
    function setLine(n) {
      glide(function () { line = n; lineNow(); }, 'line');
      count();
      syncUrl();
      if (window.scrollY > 0 && !narrow()) window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
    function lineNow() {
      lineSets.forEach(function (bs) { bs.forEach(function (x) { x.b.classList.toggle('is-on', x.n === line); x.b.setAttribute('aria-pressed', x.n === line ? 'true' : 'false'); }); });
      cards().forEach(function (c) { c.classList.toggle('m2-off', !!line && lineOf(c) !== line); });
    }
    function cap(t) { t = norm(t); return t ? t.charAt(0).toUpperCase() + t.slice(1).toLowerCase() : ''; }
    function words() {
      cards().forEach(function (c) {
        var t = c.querySelector('.product-title'), pr = c.querySelector('.product-price');
        var title = norm((t && t.textContent) || c.getAttribute('data-product-title'));
        var price = norm((pr && pr.textContent) || c.getAttribute('data-product-price'));
        var col = cap(c.getAttribute('data-product-color'));
        var sizes = [].map.call(c.querySelectorAll('.product-sizes [data-size]'), function (x) { return x.getAttribute('data-size'); });
        var gone = isOut(c);
        var outs = [].filter.call(c.querySelectorAll('.product-sizes [data-size]'), sizeOut).map(function (x) { return x.getAttribute('data-size'); });
        var key = [title, price, col, sizes.join(' '), gone, outs.join(' ')].join('|');
        var row = c.querySelector('.m2-ci');
        if (row && row.__k === key) return;
        if (!row) {
          row = el('div', 'm2-ci');
          var im = c.querySelector('.product-image');
          if (im && im.nextSibling) c.insertBefore(row, im.nextSibling); else c.appendChild(row);
        }
        row.__k = key;
        row.innerHTML = '';
        var l = el('div', 'm2-ci-l', row);
        titled(el('div', 'm2-ci-t', l), title, gone);
        var sl = el('div', 'm2-ci-s', l);
        sizes.forEach(function (z) {
          var b = btn('', sl, z), so = gone || outs.indexOf(z) >= 0;
          b.setAttribute('data-m2-size', z);
          if (so) b.className = 'is-out';
          b.setAttribute('aria-label', so ? 'Notify me when ' + title + ' in ' + z + ' is back' : 'Add ' + title + ' in ' + z);
        });
        var r = el('div', 'm2-ci-r', row);
        el('div', '', r, col);
        el('div', '', r, price);
      });
    }
    // ---- a card's pictures (its flat, then on body, then the back), swiped through: a finger or a mouse drag
    // sideways across the picture, or a trackpad's two-finger swipe over it. The picture slides out and the next in.
    function pics(c) {
      var flat = c.getAttribute('data-product-image-flat') || c.__m2flat || '';
      return [flat, c.getAttribute('data-product-image-model'), c.getAttribute('data-product-image-alt')].filter(function (u, i, a) { return u && a.indexOf(u) === i; });
    }
    function step(c, d) {
      var im = c.querySelector('.product-image'), ps = pics(c);
      if (!im || ps.length < 2 || c.__m2sliding) return;
      var i = ps.indexOf(im.getAttribute('src') || '');
      var next = ps[((i < 0 ? 0 : i) + d + ps.length) % ps.length];
      if (reduce) { im.removeAttribute('srcset'); im.removeAttribute('sizes'); im.src = next; return; }
      c.__m2sliding = true;
      im.style.transition = 'opacity .16s ease,translate .16s ease';
      im.style.opacity = '0';
      im.style.translate = (d > 0 ? -18 : 18) + 'px 0';
      setTimeout(function () {
        var pre = new Image();
        pre.onload = pre.onerror = function () {
          im.style.transition = 'none';
          im.style.translate = (d > 0 ? 18 : -18) + 'px 0';
          im.removeAttribute('srcset');
          im.removeAttribute('sizes');
          im.src = next;
          requestAnimationFrame(function () {
            requestAnimationFrame(function () {
              im.style.transition = 'opacity .22s ease,translate .26s cubic-bezier(.22,.9,.32,1)';
              im.style.opacity = '';
              im.style.translate = '';
              setTimeout(function () { im.style.transition = ''; c.__m2sliding = false; }, 280);
            });
          });
        };
        pre.src = next;
      }, 160);
    }
    function swipes(c) {
      if (c.__m2swipe) return;
      c.__m2swipe = true;
      var im = c.querySelector('.product-image');
      if (!im) return;
      im.draggable = false;
      c.addEventListener('mouseenter', function () {
        if (c.__m2pre) return;
        c.__m2pre = true;
        pics(c).forEach(function (u) { var i = new Image(); i.src = u; });
      });
      // a finger or a mouse dragged sideways
      var x0 = 0, y0 = 0, on = false, pid = null;
      im.addEventListener('pointerdown', function (e) {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        on = true; pid = e.pointerId; x0 = e.clientX; y0 = e.clientY;
      });
      im.addEventListener('pointermove', function (e) {
        if (!on || e.pointerId !== pid) return;
        var dx = e.clientX - x0, dy = e.clientY - y0;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) {
          on = false;
          c.__m2swiped = Date.now();
          step(c, dx < 0 ? 1 : -1);
        }
      });
      ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (t) { im.addEventListener(t, function () { on = false; }); });
      // a trackpad's sideways swipe (its momentum counts once)
      var acc = 0, quiet = 0, done = false;
      im.addEventListener('wheel', function (e) {
        if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
        e.preventDefault();
        clearTimeout(quiet);
        quiet = setTimeout(function () { acc = 0; done = false; }, 220);
        if (done) return;
        acc += e.deltaX;
        if (Math.abs(acc) > 46) { done = true; step(c, acc > 0 ? 1 : -1); }
      }, { passive: false });
    }
    function arrows() { cards().forEach(swipes); }

    // ---- the products come in one at a time (blur and fade, a little drop) as they come into sight. The page's own
    // version ran while the page was still hidden, so it went unseen: this one starts once the page is showing.
    (function reveal() {
      var list = cards();
      if (!('IntersectionObserver' in window) || reduce) { list.forEach(function (c) { c.classList.add('m2-in'); }); setTimeout(function () { opened = true; count(); }, 0); return; }
      var queue = [], timer = 0, io;
      function flush() {
        timer = 0;
        var q = queue.sort(function (a, b) { return list.indexOf(a) - list.indexOf(b); });
        queue = [];
        // (each in its turn, and with its picture there: with a filter on, products come up from further down the page,
        // whose pictures the browser had not fetched yet)
        var by = Date.now() + 1600;
        (function next(i, at) {
          if (i >= q.length) return;
          var c = q[i], im = c.querySelector('.product-image'), went = false;
          var go = function () { if (went) return; went = true; var w = Math.max(0, at - Date.now()); setTimeout(function () { c.classList.add('m2-in'); next(i + 1, Date.now() + 70); }, w); };
          if (!im || im.complete || Date.now() > by) { go(); return; }
          im.loading = 'eager';
          im.addEventListener('load', go, { once: true });
          im.addEventListener('error', go, { once: true });
          setTimeout(go, Math.max(0, by - Date.now()));
        })(0, 0);
      }
      function begin() {
        io = new IntersectionObserver(function (es) {
          es.forEach(function (e) {
            if (!e.isIntersecting || e.target.classList.contains('m2-in')) return;
            queue.push(e.target);
            io.unobserve(e.target);
          });
          if (queue.length && !timer) timer = setTimeout(flush, 60);
        }, { rootMargin: '0px 0px -3% 0px' });
        list.forEach(function (c) { io.observe(c); });
        // (a safety net: nothing stays hidden if the observer never answers)
        setTimeout(function () {
          list.forEach(function (c) {
            var r = c.getBoundingClientRect();
            if (!c.classList.contains('m2-in') && r.height && r.top < innerHeight && r.bottom > 0) c.classList.add('m2-in');
          });
        }, 4000);
      }
      // (and once the filter in the address, if there is one, has taken: a page refreshed with a filter on used to start
      // showing every product and then change its mind)
      (function wait(n) {
        var op = parseFloat(getComputedStyle(document.body).opacity);
        if ((op > 0.98 && settled()) || n > 70) { opened = true; return setTimeout(function () { count(); begin(); }, 40); }
        setTimeout(function () { wait(n + 1); }, 50);
      })(0);
    })();

    // ---- what the filter asks for, card by card (the page's own script does the hiding, a moment after)
    function fits(c) {
      if (line && lineOf(c) !== line) return false;
      var ty = stateOf('type'), co = stateOf('color');
      if (ty && norm(c.getAttribute('data-product-type')) !== values('data-product-type')[ty - 1]) return false;
      var v = norm(c.getAttribute('data-product-color'));
      if (colOver) return (v.toLowerCase() === 'gray' ? 'grey' : v.toLowerCase()) === colOver;
      return !co || v === values('data-product-color')[co - 1];
    }
    function on(c) { return getComputedStyle(c).display !== 'none'; }
    function settled() {
      if (!arrived) return false;
      var cw = stateOf('viewer') === 2;   // (colourways: one card per product, whichever the page keeps)
      return cards().every(function (c) { var o = on(c); return (cw ? !o || fits(c) : o === fits(c)) && !(o && c.classList.contains('mtla-fade-out')); });
    }

    // ---- a filter chosen: what leaves blurs away where it stands, what stays glides to its new place, what arrives
    // comes in from a blur. A change of view goes across the page as a wave, each picture turning into the next.
    var run = 0, EASE = 'cubic-bezier(.2,.75,.15,1)';
    function sees(r) { return r.width && r.bottom > -40 && r.top < innerHeight + 40; }
    function ghost(c, r, wait) {
      var im = c.querySelector('.product-image'), ir = r.im;
      if (!im || !ir.width) return;
      var cs = getComputedStyle(im);
      var g = el('div', 'm2-ghost', document.body), k = el('img', '', g);
      g.setAttribute('aria-hidden', 'true');
      g.style.cssText = 'left:' + ir.left + 'px;top:' + ir.top + 'px;width:' + ir.width + 'px;height:' + ir.height + 'px';
      k.alt = '';
      k.src = im.currentSrc || im.src;
      k.style.cssText = 'left:0;top:0;width:100%;height:100%;object-fit:' + cs.objectFit + ';object-position:' + cs.objectPosition;
      var a = g.animate([{ opacity: 1, filter: 'blur(0px)', scale: 1 }, { opacity: 0, filter: 'blur(14px)', scale: 0.97 }], { duration: 420, delay: wait, easing: 'ease', fill: 'both' });
      a.onfinish = a.oncancel = function () { g.remove(); };
      setTimeout(function () { g.remove(); }, 1600);
    }
    function comeIn(c, wait) {
      var im = c.querySelector('.product-image');
      if (!im) return;
      var go = function () { im.animate([{ opacity: 0, filter: 'blur(14px)', scale: 0.95 }, { opacity: 1, filter: 'blur(0px)', scale: 1 }], { duration: 620, delay: wait, easing: EASE, fill: 'backwards', id: 'm2g' }); c.classList.remove('m2-gone'); };
      if (im.complete || !im.decode) go(); else { var done = false, once = function () { if (!done) { done = true; go(); } }; im.decode().then(once, once); setTimeout(once, 900); }
    }
    function glide(change, kind) {
      if (reduce || !grid.animate || !opened || document.documentElement.classList.contains('m2-pmode')) { change(); return; }
      var me = ++run, h = document.documentElement, from = new Map(), t0 = performance.now(), wave = kind === 'viewer';
      cards().forEach(function (c) { if (!on(c) || c.classList.contains('m2-gone')) return; var r = c.getBoundingClientRect(), im = c.querySelector('.product-image'); from.set(c, { left: r.left, top: r.top, bottom: r.bottom, width: r.width, height: r.height, im: im ? im.getBoundingClientRect() : r }); });
      window.__m2glide = true;
      h.classList.add('m2-glide');
      change();
      var lead = [], x0 = Infinity, y0 = Infinity;
      from.forEach(function (r, c) { if (sees(r) && c.classList.contains('m2-in')) { lead.push(c); x0 = Math.min(x0, r.left); y0 = Math.min(y0, r.top); } });
      function step(r) { return ((r.left - x0) / (r.width || 1) + (r.top - y0) / (r.height || 1) * 1.4) * 42; }
      cards().forEach(function (c) {
        var stays = from.has(c) && fits(c);
        if (stays && !wave) return;
        // (its picture is copied where it stood before the card itself steps out)
        if (from.has(c) && lead.indexOf(c) >= 0) ghost(c, from.get(c), wave ? step(from.get(c)) : Math.random() * 70);
        c.classList.add('m2-gone');
      });
      (function wait() {
        if (me !== run) return;
        var busy = cards().some(function (c) { return on(c) && c.classList.contains('mtla-fade-out'); });
        if (busy && performance.now() - t0 < 700) { requestAnimationFrame(wait); return; }
        if (narrow() && grid.getBoundingClientRect().top < 0) window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        var past = performance.now() - t0, k = 0;
        cards().forEach(function (c) {
          if (!on(c)) { c.classList.remove('m2-gone'); return; }
          var r0 = from.get(c), was = c.classList.contains('m2-gone');
          c.getAnimations().forEach(function (a) { if (a.id === 'm2g') a.cancel(); });
          var r = c.getBoundingClientRect(), i = k++;
          if (!was) {
            var dx = r0 ? r0.left - r.left : 0, dy = r0 ? r0.top - r.top : 0;
            if (r0 && (sees(r) || sees(r0)) && Math.abs(dx) + Math.abs(dy) > 1) {
              c.classList.add('m2-in');
              c.animate([{ translate: dx + 'px ' + dy + 'px' }, { translate: '0px 0px' }], { duration: 780, delay: Math.min(230, Math.hypot(dx, dy) * 0.05 + i * 7), easing: EASE, fill: 'backwards', id: 'm2g' });
            }
            return;
          }
          if (!sees(r)) { c.classList.remove('m2-gone'); return; }
          c.classList.add('m2-in');
          comeIn(c, wave && r0 ? Math.max(0, step(r) + 150 - past) : 90 + Math.random() * 190);
        });
        count();
        setTimeout(function () { if (me === run) { h.classList.remove('m2-glide'); window.__m2glide = false; } }, 1250);
      })();
    }

    // ---- the count: its figures roll to the new number
    function tick(ce, n) {
      if (ce.__m2n === n && ce.querySelector('.m2-odo')) return;
      var o = ce.querySelector('.m2-odo'), old = ce.__m2n || 0, len = Math.max(2, String(n).length), i;
      if (!o || ce.__m2c.length < len) {
        ce.textContent = '';
        ce.style.setProperty('--m2-lh', parseFloat(getComputedStyle(ce).lineHeight) + 'px');
        o = el('span', 'm2-odo', ce);
        o.setAttribute('aria-hidden', 'true');
        el('span', 'm2-odo-t', ce);
        ce.__m2c = [];
        for (i = 0; i < len; i++) {
          var c = el('span', 'm2-odo-c', o), r = el('span', 'm2-odo-r', c);
          for (var d = 0; d < 10; d++) el('i', '', r, String(d));
          ce.__m2c.push({ c: c, r: r });
        }
        set(old);
        void o.offsetWidth;
      }
      function set(v) {
        var s = String(v), L = ce.__m2c.length;
        while (s.length < L) s = '0' + s;
        var lead = true;
        ce.__m2c.forEach(function (x, j) {
          if (s[j] !== '0' || j === L - 1) lead = false;
          x.c.classList.toggle('is-none', lead);
          x.r.style.transform = 'translateY(-' + (+s[j]) * 10 + '%)';
          x.r.style.transitionDuration = 0.75 + j * 0.2 + 's';
        });
      }
      ce.__m2n = n;
      ce.lastChild.textContent = String(n);
      set(n);
    }

    var none = null, opened = false, arrived = false;
    function count() {
      words();
      arrows();
      var n = cards().filter(function (c) { return c.style.display !== 'none' && !c.classList.contains('m2-off') && !c.classList.contains('m2-offc'); }).length;
      var ce = document.querySelector('[data-product-count]') || document.querySelector('.text-block-5');
      if (ce && opened) { if (reduce) { if (ce.textContent !== String(n)) ce.textContent = n; } else tick(ce, n); }
      if (!none) none = el('div', 'm2-none', null, 'No products here yet');
      tapes();
      if (!n) { if (none.parentNode !== grid) grid.appendChild(none); }
      else if (none.parentNode) none.parentNode.removeChild(none);
    }

    // ---- sold out: taped shut (Preferences). Pulled off, the tape stays off until the page is opened again
    var taped = [];
    function tapes() {
      if (!XP.tape) { taped.forEach(function (o) { if (o.t) o.t.kill(); if (o.b && o.b.parentNode) o.b.parentNode.removeChild(o.b); o.c.__m2tape = null; o.c.classList.remove('m2-taped'); }); taped = []; return; }
      extras(function (X) {
        if (!XP.tape) return;
        cards().filter(isOut).forEach(function (c, i) {
          var im = c.querySelector('.product-image');
          if (c.__m2tape || c.__m2untaped || !im) return;
          var o = c.__m2tape = { c: c, t: null, b: null };
          c.classList.add('m2-taped');
          o.b = btn('m2-tag m2-tape-b', c);
          el('span', '', o.b, 'Notify me');
          o.b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); notify.open(productOfCard(c)); });
          o.t = X.tape(c, im, i, {
            at: function (x, y) { o.b.style.left = x + 'px'; o.b.style.top = y + 'px'; },
            off: function () { c.__m2untaped = true; o.b.classList.add('is-on'); setTimeout(function () { o.b.classList.add('is-in'); }, 1000); }
          });
          taped.push(o);
        });
      });
    }
    xpWhen('tape', function () { tapes(); });

    // ---- FILTER: the fabric button's three dots, as words
    var STATE = ['blue', 'pink', 'green'];
    function dot(role) { return document.querySelector('.mtla-dot[data-mtla-role="' + role + '"]'); }
    function values(attr) {
      var seen = [];
      cards().forEach(function (c) { var v = norm(c.getAttribute(attr)); if (v && seen.indexOf(v) < 0) seen.push(v); });
      return seen;
    }
    function stateOf(role, list) {
      var d = dot(role), s = d ? d.getAttribute('data-mtla-state') || '' : '';
      if (role === 'viewer') return s === 'blue' ? 1 : s === 'pink' ? 2 : 0;
      if (!s) return 0;
      return STATE.indexOf(s) + 1;
    }
    function want(role, idx, list) {
      var d = dot(role);
      if (!d) return;
      var target;
      if (role === 'viewer') target = ['', 'blue', 'pink'][idx];
      else target = idx ? STATE[(idx - 1) % STATE.length] : '';
      for (var i = 0; i < 5 && (d.getAttribute('data-mtla-state') || '') !== target; i++) d.click();
    }
    // every colour the filter offers (name, swatch, light enough to need an outline)
    var COLOURS = [['Beige', '#d9c9a7'], ['Black', '#242121'], ['Blue', '#2c55d3'], ['Brown', '#6b5444'], ['Gold', '#c7a034'],
      ['Grey', '#8a8181'], ['Green', '#2f8a46'], ['Multicolour', 'conic-gradient(#e0413a 0 25%,#f0c419 0 50%,#2f8a46 0 75%,#2c55d3 0)'], ['Navy', '#1f2a5c'],
      ['Pink', '#f0b6c4', 1], ['Purple', '#8a52c4'], ['Red', '#d8322e'], ['White', '#ffffff', 1], ['Yellow', '#f0d01f', 1]];
    // a colour the shop doesn't carry yet: every product steps aside (the count and "No products here yet" follow)
    var colOver = '';
    function setColOver(k) {
      colOver = k;
      cards().forEach(function (c) {
        var v = norm(c.getAttribute('data-product-color')).toLowerCase();
        if (v === 'gray') v = 'grey';
        c.classList.toggle('m2-offc', !!k && v !== k);
      });
      count();
    }
    // (a colour the shop has goes through the page's own filter; any other simply shows that nothing is there yet)
    function colourTo(key) {
      var at = key ? values('data-product-color').map(function (v) { return v.toLowerCase() === 'gray' ? 'grey' : v.toLowerCase(); }).indexOf(key) : -1;
      if (!key || at >= 0) { setColOver(''); want('color', at + 1); }
      else { want('color', 0); setColOver(key); }
    }
    // the view, the colour and the line are kept in the address with the type, so a refresh comes back to the same products
    function syncUrl() {
      var u = new URL(location.href), co = stateOf('color'), v = stateOf('viewer');
      var c = colOver || (co ? values('data-product-color')[co - 1].toLowerCase() : '');
      [['colour', c], ['view', ['', 'body', 'colourways'][v] || ''], ['line', line]].forEach(function (x) { if (x[1]) u.searchParams.set(x[0], x[1]); else u.searchParams.delete(x[0]); });
      history.replaceState(history.state, '', u.pathname + u.search + u.hash);
    }
    function fromUrl() {
      var q = new URLSearchParams(location.search), t = q.get('type'), i;
      if (t && (i = values('data-product-type').map(function (v) { return v.toLowerCase(); }).indexOf(t.toLowerCase())) >= 0) want('type', i + 1);
      if ((i = ['', 'body', 'colourways'].indexOf(q.get('view') || '')) > 0) want('viewer', i);
      if (q.get('colour')) colourTo(q.get('colour').toLowerCase());
      if (/^(motorella|nullwrk)$/.test(q.get('line') || '')) { line = q.get('line'); lineNow(); }
      arrived = true;
    }
    var fsets = [];
    function filterUI(parent) {
      var w = el('div', 'm2-filter', parent);
      var b = btn('m2-fbtn', w);
      b.innerHTML = 'Filter<i>+</i>';
      b.setAttribute('aria-expanded', 'false');
      var menu = el('div', 'm2-fmenu', w);
      menu.setAttribute('role', 'dialog');
      menu.setAttribute('aria-label', 'Filter');
      var colsBox = el('div', 'm2-fcols', menu);
      var set = { b: b, menu: menu, groups: [] };
      [['View', 'viewer', ['Flat', 'On body', 'Colourways']], ['Type', 'type', null], ['Colour', 'color', null]].forEach(function (g) {
        var isCol = g[1] === 'color';
        var have = isCol ? values('data-product-color').map(function (v) { return v.toLowerCase() === 'gray' ? 'grey' : v.toLowerCase(); }) : null;
        // colours: the full list (even ones not in the shop yet); the ones the shop has go through the page's own
        // filter, the others simply show that nothing is there yet
        var list = isCol ? ['All'].concat(COLOURS.map(function (c) { return c[0]; })) : (g[2] || ['All'].concat(values('data-product-type')));
        if (!isCol && !g[2] && list.length < 2) return;
        var box = el('div', 'm2-fgroup' + (isCol ? ' m2-fgroup-col' : ''), colsBox);
        el('div', 'm2-flab', box, g[0]);
        var opts = el('div', 'm2-fopts', box);
        var bs = list.map(function (label, i) {
          var o = btn('', opts);
          if (isCol && i) {
            var sw = el('span', 'm2-fsw', o);
            sw.style.setProperty('--m2-sw', COLOURS[i - 1][1]);
            if (COLOURS[i - 1][2]) sw.classList.add('is-light');
          }
          el('span', '', o, label);
          o.addEventListener('click', function (e) {
            e.stopPropagation();
            if (o.classList.contains('is-on')) return;
            glide(function () { if (isCol) colourTo(i ? label.toLowerCase() : ''); else want(g[1], i); }, g[1]);
            syncUrl();
            // the page swaps the cards a moment later: read every state back once it has
            setTimeout(syncFilter, 30);
            setTimeout(function () { syncFilter(); count(); }, 260);
            if (g[1] === 'type') syncTypeUrl(i ? list[i].toLowerCase() : '');
          });
          return o;
        });
        var grp = { role: g[1], bs: bs };
        if (isCol) grp.at = function () {
          if (colOver) return list.map(function (x) { return x.toLowerCase(); }).indexOf(colOver);
          var k = stateOf('color');
          return k ? list.map(function (x) { return x.toLowerCase(); }).indexOf(have[k - 1]) : 0;
        };
        set.groups.push(grp);
      });
      var foot = el('div', 'm2-ffoot', menu);
      var reset = set.reset = btn('m2-freset', foot, 'Reset all');
      reset.addEventListener('click', function (e) {
        e.stopPropagation();
        glide(function () {
          ['viewer', 'type', 'color'].forEach(function (r) { want(r, 0); });
          setColOver('');
        }, stateOf('viewer') ? 'viewer' : 'reset');
        syncTypeUrl('');
        syncUrl();
        setTimeout(syncFilter, 30);
        setTimeout(function () { syncFilter(); count(); }, 260);
      });
      btn('m2-fclose', foot, 'Close').addEventListener('click', function (e) {
        e.stopPropagation();
        menu.classList.remove('is-open');
        b.classList.remove('is-open');
        b.setAttribute('aria-expanded', 'false');
        b.querySelector('i').textContent = '+';
      });
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        var on = !menu.classList.contains('is-open');
        fsets.forEach(function (s) { s.menu.classList.remove('is-open'); s.b.classList.remove('is-open'); s.b.setAttribute('aria-expanded', 'false'); });
        menu.classList.toggle('is-open', on);
        b.classList.toggle('is-open', on);
        b.setAttribute('aria-expanded', on ? 'true' : 'false');
        b.querySelector('i').textContent = on ? '−' : '+';
        if (!on) fsets.forEach(function (s) { s.b.querySelector('i').textContent = '+'; });
      });
      menu.addEventListener('click', function (e) { e.stopPropagation(); });
      fsets.push(set);
      return w;
    }
    function syncFilter() {
      fsets.forEach(function (s) {
        s.groups.forEach(function (g) {
          var at = g.at ? g.at() : stateOf(g.role);
          g.bs.forEach(function (o, i) { o.classList.toggle('is-on', i === at); });
        });
        if (s.reset) s.reset.classList.toggle('is-live', !!colOver || s.groups.some(function (g) { return stateOf(g.role) > 0; }));
      });
    }
    function syncTypeUrl(t) {
      var u = new URL(location.href);
      if (t) u.searchParams.set('type', t); else u.searchParams.delete('type');
      history.replaceState(history.state, '', u.pathname + u.search + u.hash);
    }
    // the filter stays open while things are chosen in it (choosing presses the page's own fabric dots, whose clicks
    // pass through here): only Close, FILTER again or a click elsewhere on the page closes it
    document.addEventListener('click', function (e) {
      var t = e.target;
      if (!e.isTrusted || (t && t.closest && t.closest('.m2-filter,.mtla-toggle-bar,.mtla-dot'))) return;
      fsets.forEach(function (s) { if (s.menu.classList.contains('is-open')) { s.menu.classList.remove('is-open'); s.b.classList.remove('is-open'); s.b.setAttribute('aria-expanded', 'false'); s.b.querySelector('i').textContent = '+'; } });
    });

    // in the sidebar (wide screens): the two lines beside the count, the filter where the fabric button was
    var row = document.querySelector('.products-count-row');
    if (row) linesUI(row);
    if (sidebar) {
      var bar = sidebar.querySelector('.mtla-toggle-bar');
      var fw = filterUI(sidebar);
      if (bar && bar.parentNode === sidebar) sidebar.insertBefore(fw, bar);
    }
    // on a phone: a strip that stays at the top while the products scroll
    el('div', 'm2-veil', document.body);
    var strip = el('div', 'm2-strip');
    linesUI(strip);
    filterUI(strip);
    grid.parentNode.insertBefore(strip, grid);
    (function wait(n) {
      if (dot('type') || n > 40) { fromUrl(); syncFilter(); count(); setTimeout(syncFilter, 300); return; }
      setTimeout(function () { wait(n + 1); }, 100);
    })(0);
    if ('MutationObserver' in window) {
      var t = 0;
      new MutationObserver(function () { clearTimeout(t); t = setTimeout(function () { count(); syncFilter(); }, 60); }).observe(grid, { attributes: true, subtree: true, attributeFilter: ['style', 'data-product-color', 'data-sold-out', 'src'] });
    }

    // ---- a product's own page
    var page = productPage(cards);
    shopApi = {
      showGrid: function (type) {
        page.close(true);
        if (type !== undefined) {
          var list = values('data-product-type');
          var i = type ? list.indexOf(type) + 1 : 0;
          want('type', Math.max(0, i));
          setTimeout(function () { syncFilter(); count(); }, 260);
          syncTypeUrl(type || '');
        }
      }
    };
  }

  // ------------------------------------------------------------------------------------------------ the product page
  function productPage(cards) {
    var wrap = document.querySelector('.shop-wrapper') || document.body;
    var body = document.querySelector('.shop-body');
    var root = el('section', 'm2p');
    root.setAttribute('aria-label', 'Product');
    if (body && body.parentNode) body.parentNode.insertBefore(root, body.nextSibling); else wrap.appendChild(root);
    var bar = el('div', 'm2p-bar', document.body);
    var cur = null, sel = null, gridY = 0, baseTitle = document.title;

    function text(c, s, a) { var e = c.querySelector(s); var t = e && norm(e.textContent); return t || norm(c.getAttribute(a)); }
    function data(c) {
      var title = text(c, '.product-title', 'data-product-title');
      var color = norm(c.getAttribute('data-product-color')).toLowerCase();
      var de = c.querySelector('.product-description'), desc = '';
      if (de) {
        var cl = de.cloneNode(true);
        [].forEach.call(cl.querySelectorAll('br'), function (b) { b.replaceWith('\n'); });
        desc = cl.textContent.replace(/[ \t]+/g, ' ').replace(/\n /g, '\n').trim();
      }
      var flat = c.getAttribute('data-product-image-flat') || c.__m2flat || '';
      var imgs = [c.getAttribute('data-product-image-model'), flat, c.getAttribute('data-product-image-alt')].filter(function (u, i, a) { return u && a.indexOf(u) === i; });
      return {
        card: c, title: title, color: color, price: text(c, '.product-price', 'data-product-price'), desc: desc, flat: flat, imgs: imgs,
        sizes: [].map.call(c.querySelectorAll('[data-size]'), function (s) { return { code: s.getAttribute('data-size'), label: norm(s.textContent) || s.getAttribute('data-size') }; }),
        chart: c.getAttribute('data-size-chart') || '', note: c.getAttribute('data-size-note') || '',
        hero: heroOf(c),
        slug: slugify(title + (color ? '-' + color : ''))
      };
    }
    // the photo over the product's words: the card's own (an image with the class product-hero inside the card), or
    // else the one for every product page (the image inside the block with the class product-page-photo), or else
    // the house photo kept in the repo
    function heroOf(c) {
      var im = c.querySelector('img.product-hero,.product-hero img,img[data-product-hero]') || document.querySelector('.product-page-photo img,img.product-page-photo');
      var u = im ? im.getAttribute('src') || '' : '';
      // (an image box still holding Webflow's placeholder counts as empty)
      if (!im || !u || /\/placeholder[^\/]*\.(svg|png)/i.test(u)) return HERO.src;
      return im.currentSrc || im.src || u;
    }
    function bySlug(s) { return cards().filter(function (c) { return data(c).slug === s; })[0] || null; }
    function family(d) {
      var seen = {};
      return cards().filter(function (c) {
        if (text(c, '.product-title', 'data-product-title').toLowerCase() !== d.title.toLowerCase()) return false;
        var k = norm(c.getAttribute('data-product-color')).toLowerCase();
        if (seen[k]) return false;
        return (seen[k] = true);
      }).map(data);
    }

    function render(d) {
      cur = d;
      sel = null;
      root.innerHTML = '';
      root.classList.remove('m2p-swap');
      var hex = HEX[d.color] || '#8a8181';
      var grid = el('div', 'm2p-grid', root);
      var gal = el('div', 'm2p-gal', grid);
      var stack = el('div', 'm2p-stack', gal);
      var dots = el('div', 'm2p-dots', gal);
      var shots = d.imgs.map(function (u, i) {
        var f = el('figure', 'm2p-shot', stack);
        var im = el('img', '', f);
        im.alt = d.title + ' — ' + (i + 1);
        im.decoding = 'async';
        if (i > 1) im.loading = 'lazy';
        im.onload = function () { im.classList.add('is-in'); };
        im.src = u;
        // (always from blurred, even when the picture is already loaded: a colour change blurs its pictures in)
        if (im.complete && im.naturalWidth) requestAnimationFrame(function () { requestAnimationFrame(function () { im.classList.add('is-in'); }); });
        var b = btn('m2p-dot', dots);
        b.style.setProperty('--m2-sq', hex);
        b.setAttribute('aria-label', 'Picture ' + (i + 1));
        b.addEventListener('click', function () { goShot(i); });
        return f;
      });
      if (shots.length < 2) dots.style.display = 'none';

      var side = el('aside', 'm2p-side', grid);
      var inf = el('div', 'm2p-info', side);
      if (d.hero) {
        var hf = el('figure', 'm2p-hero', inf);
        var hi = el('img', '', hf);
        hi.alt = '';
        if (d.hero === HERO.src) hi.style.objectPosition = HERO.pos;
        hi.onload = function () { hi.classList.add('is-in'); };
        hi.onerror = function () { if (hf.parentNode) hf.parentNode.removeChild(hf); };
        hi.src = d.hero;
        if (hi.complete && hi.naturalWidth) hi.classList.add('is-in');
      }
      el('h1', 'm2p-title', inf, d.title);
      el('div', 'm2p-price', inf, usd(d.price));
      var ship = el('div', 'm2p-ship', inf);
      btn('', ship, 'Shipping').addEventListener('click', function () { info.open('shipping'); });
      ship.appendChild(document.createTextNode(' calculated at checkout'));
      if (d.desc) el('p', 'm2p-desc', inf, d.desc);
      var fam = family(d);
      el('div', 'm2p-lab', inf, 'Colour: ' + (d.color || '—'));
      var sw = el('div', 'm2p-sw', inf);
      fam.forEach(function (x) {
        var s = btn('m2p-swatch' + (x.slug === d.slug ? ' is-on' : ''), sw);
        s.style.setProperty('--m2-sq', HEX[x.color] || '#8a8181');
        s.setAttribute('aria-label', x.color || 'colour');
        s.title = (x.color || '').toUpperCase();
        s.addEventListener('click', function () {
          if (x.slug === d.slug || root.classList.contains('m2p-swap')) return;
          root.classList.add('m2p-swap');
          setTimeout(function () { go(x.slug, true); }, reduce ? 0 : 230);
        });
      });
      el('div', 'm2p-lab', inf, 'Size:');
      var sizes = el('div', 'm2p-sizes', inf);
      var sizeBtns = d.sizes.map(function (s) {
        var b = btn('', sizes, s.label);
        b.addEventListener('click', function () { pick(s); });
        return b;
      });
      var add = btn('m2p-add', inf, 'Add to cart');
      var msg = el('div', 'm2p-msg', inf);
      add.addEventListener('click', function () { addNow(msg); });
      var more = el('div', 'm2p-more', inf);
      var scBtn = btn('', more, 'Size chart');
      var fold = el('div', 'm2p-fold', inf);
      var foldIn = el('div', 'm2p-fold-in', el('div', '', fold));
      var hasChart = sizeChart(foldIn, d.chart, d.note);
      if (!hasChart) more.style.display = 'none';
      scBtn.addEventListener('click', function () {
        var on = !fold.classList.contains('is-open');
        fold.classList.toggle('is-open', on);
        scBtn.classList.toggle('is-on', on);
      });

      // the other products
      function inset() { root.style.setProperty('--m2p-in', Math.max(0, Math.round(root.getBoundingClientRect().left)) + 'px'); }
      if (!root.__m2in) { root.__m2in = true; window.addEventListener('resize', function () { if (root.firstChild) inset(); }); }
      var rail = el('div', 'm2p-rail', root);
      el('div', 'm2p-rail-lab', rail, 'Other products:');
      var view = el('div', 'm2p-rail-view', rail);
      var track = el('div', 'm2p-rail-track', view);
      var seen = {}, rest = [];
      seen[d.slug] = 1;
      cards().map(data).forEach(function (x) { if (!seen[x.slug]) { seen[x.slug] = 1; rest.push(x); } });
      if (!rest.length) rail.style.display = 'none';
      inset();
      requestAnimationFrame(inset);
      if (railRow) railRow.kill();
      railRow = othersRow(rail, view, track, rest, function (x) {
        var it = btn('m2p-rail-item', track);
        var im = el('img', '', it);
        im.src = x.flat;
        im.alt = '';
        im.loading = 'lazy';
        var ci = el('div', 'm2p-rail-ci', it);
        el('b', '', ci, x.title);
        var rr = el('i', '', ci);
        if (x.color) el('div', '', rr, x.color.charAt(0).toUpperCase() + x.color.slice(1));
        el('div', '', rr, x.price);
        it.addEventListener('click', function () { go(x.slug, true); });
        return it;
      }, function () { return !document.documentElement.classList.contains('m2-pmode'); });

      // the phone's size and add, held at the foot of the screen
      bar.innerHTML = '';
      bar.classList.remove('is-pick');
      var opts = el('div', 'm2p-bar-opts', bar);
      var barSize = btn('m2p-bar-size', bar, 'Select size');
      var barAdd = btn('m2p-bar-add', bar, 'Add to cart');
      var optBtns = d.sizes.map(function (s) {
        var b = btn('', opts, s.label);
        b.addEventListener('click', function () { pick(s); bar.classList.remove('is-pick'); });
        return b;
      });
      barSize.addEventListener('click', function () { bar.classList.toggle('is-pick'); });
      barAdd.addEventListener('click', function () {
        if (!sel) { bar.classList.add('is-pick'); barSize.textContent = 'Select a size'; return; }
        addNow(msg);
      });
      function pick(s) {
        sel = s;
        sizeBtns.forEach(function (b, i) { b.classList.toggle('is-on', d.sizes[i] === s); });
        optBtns.forEach(function (b, i) { b.classList.toggle('is-on', d.sizes[i] === s); });
        barSize.textContent = 'Size: ' + s.label;
        msg.textContent = '';
      }
      if (d.sizes.length === 1) pick(d.sizes[0]);

      // which picture is in view: its square lights up
      var stackEl = stack;
      function active() {
        var best = 0, bd = Infinity;
        if (narrow()) {
          var w = stackEl.clientWidth || 1;
          best = Math.round(stackEl.scrollLeft / w);
        } else {
          var mid = window.innerHeight / 2;
          shots.forEach(function (f, i) {
            var r = f.getBoundingClientRect();
            var dd = Math.abs(r.top + r.height / 2 - mid);
            if (dd < bd) { bd = dd; best = i; }
          });
          var sr = stackEl.getBoundingClientRect();
          dots.classList.toggle('is-gone', sr.bottom < window.innerHeight * 0.55 || sr.top > window.innerHeight * 0.45);
        }
        [].forEach.call(dots.children, function (b, i) { b.classList.toggle('is-on', i === best); });
      }
      var raf = 0;
      var onMove = function () { cancelAnimationFrame(raf); raf = requestAnimationFrame(active); };
      stackEl.addEventListener('scroll', onMove, { passive: true });
      H.onMove = onMove;
      function goShot(i) {
        var f = shots[i];
        if (!f) return;
        if (narrow()) stackEl.scrollTo({ left: f.offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
        else window.scrollTo({ top: window.scrollY + f.getBoundingClientRect().top, behavior: reduce ? 'auto' : 'smooth' });
      }
      active();
      setTimeout(active, 100);
      document.title = d.title + ' — motorella';
    }

    function addNow(msg) {
      if (!cur) return;
      if (!sel) {
        msg.textContent = 'Select a size';
        return;
      }
      Cart.add({ id: cur.slug, title: cur.title, price: cur.price, image: cur.flat, size: sel.code || sel.label, color: cur.color });
      msg.textContent = 'Added — ' + sel.label;
      if (cartUI) cartUI.open(true);
    }

    var railRow = null;
    function enter() {
      document.documentElement.classList.add('m2-pmode');
    }
    function leave() {
      document.documentElement.classList.remove('m2-pmode');
      document.title = baseTitle;
      if (railRow) { railRow.kill(); railRow = null; }
    }
    // to a product: its own address, so it can be shared and the back button comes back to the products
    function go(slug, push) {
      var c = bySlug(slug);
      if (!c) return false;
      if (push) {
        if (!document.documentElement.classList.contains('m2-pmode')) {
          gridY = window.scrollY;
          history.replaceState({ m2grid: true, y: gridY }, '', location.pathname + location.search + location.hash);
        }
        history.pushState({ m2p: slug }, '', P.shop + '?product=' + encodeURIComponent(slug));
      }
      render(data(c));
      enter();
      window.scrollTo(0, 0);
      setTimeout(ink, 60);
      return true;
    }
    function close(push) {
      if (!document.documentElement.classList.contains('m2-pmode')) return;
      leave();
      if (push) history.pushState({ m2grid: true, y: 0 }, '', P.shop);
      setTimeout(ink, 60);
    }
    window.addEventListener('popstate', function (e) {
      var s = e.state || {};
      var q = new URLSearchParams(location.search).get('product');
      if (q && go(q, false)) return;
      leave();
      var y = typeof s.y === 'number' ? s.y : gridY;
      requestAnimationFrame(function () { window.scrollTo(0, y); });
      setTimeout(ink, 60);
    });
    window.addEventListener('scroll', function () { if (H.onMove && document.documentElement.classList.contains('m2-pmode')) H.onMove(); }, { passive: true });
    window.addEventListener('resize', function () { if (H.onMove) H.onMove(); });

    // a product card opens its page (a finger's first tap still opens the card's sizes, as before)
    var lastPtr = '';
    window.addEventListener('pointerdown', function (e) { lastPtr = e.pointerType || ''; }, true);
    window.addEventListener('click', function (e) {
      var c = e.target.closest && e.target.closest('.product-card');
      if (!c) return;
      if (e.target.closest('[data-size-toggle],.mtla-color-picker,.mtla-color-dot,.mx-tape,.m2-tape-b')) return;
      if (c.__m2swiped && Date.now() - c.__m2swiped < 600) { e.preventDefault(); e.stopImmediatePropagation(); return; }
      // (sold out: the NOTIFY ME tag, a size, or with a mouse the picture itself, where the pointer says NOTIFY ME, open
      // the sign-up; the name still goes to the product's page. A size that alone is sold out opens it for that size)
      var zb = e.target.closest('[data-m2-size]'), gone = isOut(c);
      if ((gone && (e.target.closest('.mh-soldout') || (lastPtr !== 'touch' && !e.target.closest('.m2-ci-t')))) || (lastPtr !== 'touch' && zb && zb.classList.contains('is-out'))) {
        e.preventDefault();
        e.stopImmediatePropagation();
        notify.open(productOfCard(c), zb ? zb.getAttribute('data-m2-size') : '');
        return;
      }
      // (a size under a card adds it to the cart from a computer; a finger's tap anywhere on the card opens the product)
      var sz = lastPtr === 'touch' ? null : e.target.closest('[data-m2-size]') || e.target.closest('[data-size]');
      if (sz) {
        // quick add from the card: the same cart line as the product page's, colour included
        e.preventDefault();
        e.stopImmediatePropagation();
        var d0 = data(c);
        Cart.add({ id: d0.slug, title: d0.title, price: d0.price, image: d0.flat, size: sz.getAttribute('data-m2-size') || sz.getAttribute('data-size'), color: d0.color });
        if (cartUI) cartUI.open(true);
        return;
      }
      e.preventDefault();
      e.stopImmediatePropagation();
      c.classList.remove('mh-sz');
      goTo(P.product + '?product=' + encodeURIComponent(data(c).slug));
    }, true);

    // arriving at a product's address
    var q = new URLSearchParams(location.search).get('product');
    // (the products have their own page now: an old address with ?product= goes on to it)
    if (q) { location.replace(P.product + '?product=' + encodeURIComponent(q)); return { go: go, close: close }; }
    if (q) {
      enter();
      if (!go(q, false)) leave();
      else history.replaceState({ m2p: q }, '', location.pathname + location.search);
    }
    return { go: go, close: close };
  }

  // ------------------------------------------------------------------------------------------------ sold out: notify me
  // A product is sold out when its card on the shop page says so (data-sold-out="true", set in Webflow and later from
  // Shopify's stock count) or when every one of its sizes is. Its name is then followed by "- SOLD OUT" in grey, and
  // NOTIFY ME (over its picture, by the pointer, and in place of Add to cart) opens a sign-up in the middle of the screen.
  function yes(n) { return /^(true|yes|1)$/i.test(n.getAttribute('data-sold-out') || ''); }
  function sizeOut(s) { return yes(s) || s.classList.contains('is-sold-out') || parseInt(s.getAttribute('data-stock') || '', 10) === 0; }
  function isOut(c) {
    if (yes(c)) return true;
    var z = c.querySelectorAll('[data-size]');
    return z.length > 0 && [].every.call(z, sizeOut);
  }
  function titled(n, title, gone) {
    n.textContent = (title || '') + (gone ? ' ' : '');
    if (gone) el('span', 'm2-so', n, '- SOLD OUT');   // (kept together: on a narrow card it goes to the next line whole)
  }

  // The sign-up is Webflow's own form (the component "Notify me form", on the home, shop and product pages): every address
  // lands in Webflow's form submissions with the product, its colour and the size wanted. This only shows it: the page
  // blurs, the product's name and the same EMAIL | SUBMIT box as the footer's stand in the middle.
  var NOTIFY_CSS = [
    '.m2s{position:fixed;inset:0;z-index:1300;display:flex;align-items:center;justify-content:center;box-sizing:border-box;padding:20px;color:' + INK + ';font-family:' + F + ';',
    // (one even blur over the page, nothing behind the box: Elijah's choice)
    '  background:rgba(249,249,249,.5);-webkit-backdrop-filter:blur(16px) saturate(1.1);backdrop-filter:blur(16px) saturate(1.1);overscroll-behavior:contain;outline:none!important;',
    '  opacity:0;visibility:hidden;transition:opacity .35s ease,visibility 0s linear .35s;-webkit-tap-highlight-color:transparent}',
    '.m2s.is-open{opacity:1;visibility:visible;transition:opacity .35s ease,visibility 0s}',
    '.m2s-in{width:300px;max-width:100%;text-align:center;opacity:0;transform:translateY(8px);filter:blur(6px);transition:opacity .3s ease,transform .3s ease,filter .3s ease}',
    '.m2s.is-open .m2s-in{opacity:1;transform:none;filter:none;transition:opacity .5s ease .08s,transform .6s cubic-bezier(.2,.75,.15,1) .08s,filter .5s ease .08s}',
    '.m2s-t{margin:0;font:400 11px/16px ' + F + ';letter-spacing:.02em;text-transform:uppercase}',
    '.m2s .m2-so{color:#5f5f5f}',
    '.m2s-c{margin:0 0 16px;font:400 11px/16px ' + F + ';color:#4a4a4a}',
    // the box: the footer's, line for line
    '.m2s .m2s-f{display:block!important;position:relative;width:300px;max-width:100%;height:28px;margin:0 auto;padding:0;font:400 9.5px/1 ' + F + ';letter-spacing:.16em;text-transform:uppercase}',
    '.m2s-f form{position:relative;display:flex;align-items:stretch;overflow:hidden;width:100%;height:28px;margin:0;padding:0;border:1px solid rgba(0,0,0,.16);background:rgba(255,255,255,.28);box-sizing:border-box;transition:border-color .3s ease}',
    '.m2s-f form:focus-within{border-color:rgba(0,0,0,.34)}',
    '.m2s-f form > label,.m2s-f form > input.m2s-h{display:none!important}',
    // (Webflow's spam check, empty unless it has to ask something, sits under the box)
    '.m2s-f.has-ask form{overflow:visible}.m2s-f form > div{position:absolute;left:50%;top:calc(100% + 60px);transform:translateX(-50%);z-index:6;margin:0}',
    '.m2s-f input.m2s-e{-webkit-user-select:text;user-select:text;touch-action:manipulation;flex:1 1 auto;min-width:0;width:auto;height:26px;margin:0;padding:0 12px;border:0;border-radius:0;background:transparent;box-shadow:none;color:#3d3d40;font:inherit;letter-spacing:.12em;',
    '  text-transform:uppercase;text-align:center;line-height:normal;outline:none;-webkit-appearance:none;appearance:none}',
    '.m2s-f input.m2s-e:-webkit-autofill{-webkit-text-fill-color:#3d3d40;transition:background-color 999999s ease-in-out 0s;caret-color:#3d3d40}',
    '.m2s-f input.m2s-e::placeholder{color:#77777a;letter-spacing:.16em;opacity:1;transition:opacity .25s ease}',
    '.m2s-f input.m2s-e:focus::placeholder{opacity:0}',
    '.m2s-f input[type=submit]{flex:none;display:block;width:76px;height:26px;margin:0;padding:0 0 0 .16em;border:0;border-left:1px solid rgba(0,0,0,.16);border-radius:0;background:transparent;color:#3d3d40;font:inherit;',
    '  letter-spacing:inherit;text-transform:uppercase;line-height:normal;cursor:pointer;-webkit-appearance:none;appearance:none;transition:background-color .25s ease}',
    '@media (any-hover:hover){.m2s-f input[type=submit]:hover{background:rgba(14,14,17,.07)}}',
    // (an iPhone zooms into any box typed in under 16px: there the box is 16px drawn at three fifths)
    '@supports (-webkit-touch-callout:none){.m2s-f input.m2s-e{position:absolute;left:0;top:0;width:calc((100% - 76px) / .6);height:43.4px;font-size:16px;transform:scale(.6);transform-origin:0 0;padding:0 16px}.m2s-f input[type=submit]{margin-left:auto}}',
    // (sent: the box itself never leaves. Its words fade and the tick is drawn in the same frame)
    '.m2s-f form{display:flex!important}.m2s-f form > input{transition:opacity .16s ease,background-color .25s ease}.m2s.is-sent .m2s-f form > input{opacity:0!important;pointer-events:none}',
    '.m2s-f .w-form-done{position:absolute;inset:0;margin:0;padding:0;border:0;background:none;box-sizing:border-box;outline:none!important;box-shadow:none!important;pointer-events:none}',
    // (drawn by sliding a little window over the finished tick, which the graphics card does alone: nothing is repainted
    // under the blur, so it stays smooth while the form is still being sent off)
    '.m2s-f .m2s-k{display:block;box-sizing:border-box;padding:0;position:absolute;left:50%;top:50%;width:20px;height:20px;margin:-10px 0 0 -10px;overflow:hidden;will-change:transform;animation:m2sKa .38s cubic-bezier(.35,.1,.25,1) .06s both}',
    '.m2s-f .m2s-k svg{display:block;box-sizing:border-box;width:20px;height:20px;max-width:none;margin:0;padding:0;fill:none;stroke:#2aa84a;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;will-change:transform;animation:m2sKb .38s cubic-bezier(.35,.1,.25,1) .06s both}',
    '@keyframes m2sKa{from{transform:translate3d(-100%,0,0)}to{transform:none}}@keyframes m2sKb{from{transform:translate3d(100%,0,0)}to{transform:none}}',
    '.m2s-f .w-form-fail{position:absolute;left:0;right:0;top:calc(100% + 8px);margin:0;padding:0;background:none;text-align:center;white-space:nowrap;font-size:8.5px;letter-spacing:.16em;color:#b0413e}',
    // the sizes, then the way to the product's page
    '.m2s-z{display:flex;flex-wrap:wrap;justify-content:center;gap:2px 14px;margin:14px 0 0;transition:opacity .3s ease}',
    '.m2s-z button,.m2s-v,.m2s-x{padding:0;margin:0;background:none;border:0;cursor:pointer;font:400 10px/20px ' + F + ';letter-spacing:.02em;text-transform:uppercase;color:#5f5f5f;text-decoration:none;text-underline-offset:3px;text-decoration-thickness:1px}',
    '.m2s-z button.is-on{color:' + INK + ';text-decoration:underline}',
    '.m2s-v{display:inline-block;margin-top:12px;transition:opacity .3s ease}',
    '.m2s-x{position:absolute;right:28px;top:calc(16px + env(safe-area-inset-top,0px));font-size:11px;color:' + INK + '}',
    '@media (any-hover:hover){.m2s-z button:hover,.m2s-v:hover{color:' + INK + '}.m2s-v:hover,.m2s-x:hover{text-decoration:underline}}',
    '.m2s.is-sent .m2s-z,.m2s.is-sent .m2s-v{opacity:0;pointer-events:none}',
    '@media (max-width:' + NARROW + 'px){.m2s-x{right:20px}.m2s-z button{line-height:28px;padding:0 3px}}',
    '@media (prefers-reduced-motion:reduce){.m2s,.m2s-in{transition-duration:.01s!important}}'
  ].join('');
  var notify = (function () {
    var box, inn, tt, cc, zz, vv, src, form, mail, send, done, was, size = '', cur = null, shut = 0;
    function field(n) { return form.querySelector('[name="' + n + '"],[data-name="' + n + '"]'); }
    function put(n, v) { var f = field(n); if (f) f.value = v; }
    function build() {
      if (box) return true;
      src = document.querySelector('.mh-notify-src');
      form = src && src.querySelector('form');
      mail = form && (form.querySelector('input[type=email]') || field('Email'));
      if (!mail) return false;
      var st = el('style');
      st.textContent = NOTIFY_CSS;
      document.head.appendChild(st);
      box = el('div', 'm2s');
      box.tabIndex = -1;
      box.setAttribute('role', 'dialog');
      box.setAttribute('aria-modal', 'true');
      box.setAttribute('aria-label', 'Notify me when it is back');
      inn = el('div', 'm2s-in', box);
      tt = el('p', 'm2s-t', inn);
      cc = el('p', 'm2s-c', inn);
      src.classList.add('m2s-f');
      inn.appendChild(src);
      zz = el('div', 'm2s-z', inn);
      zz.setAttribute('role', 'group');
      zz.setAttribute('aria-label', 'Size');
      vv = el('a', 'm2s-v', inn, 'View product');
      var x = btn('m2s-x', box, 'Close');
      x.addEventListener('click', close);
      [].forEach.call(form.querySelectorAll('input:not([type=submit])'), function (i) { i.classList.add(i === mail ? 'm2s-e' : 'm2s-h'); if (i !== mail) i.required = false; });
      mail.type = 'email';
      mail.required = true;
      mail.placeholder = 'Email';
      mail.setAttribute('autocomplete', 'email');
      mail.setAttribute('aria-label', 'Email');
      send = form.querySelector('input[type=submit]');
      if (send) { send.value = 'Submit'; send.setAttribute('data-wait', '···'); }
      done = src.querySelector('.w-form-done');
      var fail = src.querySelector('.w-form-fail');
      if (done) {
        done.innerHTML = '<span class="m2s-k"><svg viewBox="-3 -3 30 30" aria-hidden="true"><path d="M5 12.5l4.4 4.4L19 7.2"/></svg></span>';
        done.setAttribute('role', 'status');
        done.setAttribute('aria-label', 'Signed up');
        // sent: the tick alone, then the page comes back
        new MutationObserver(function () {
          var on = getComputedStyle(done).display !== 'none';
          if (on === box.classList.contains('is-sent')) return;
          box.classList.toggle('is-sent', on);
          clearTimeout(shut);
          if (on) shut = setTimeout(close, 2400);
        }).observe(done, { attributes: true, attributeFilter: ['style', 'class'] });
      }
      if (fail) fail.innerHTML = '<div>Could not send — try again</div>';
      document.body.appendChild(box);
      // (only a tap that also began outside closes it: on a phone, tapping the email box used to move the window as the
      // keyboard came up, the end of the tap then fell outside it and shut it again before anything could be typed)
      var out = false;
      ['pointerdown', 'mousedown', 'touchstart'].forEach(function (n) { box.addEventListener(n, function (e) { if (n !== 'mousedown' || !window.PointerEvent) out = !inn.contains(e.target); }, { passive: true, capture: true }); });
      box.addEventListener('click', function (e) { if (out && !inn.contains(e.target)) close(); });
      // (a tap anywhere on the box's own frame goes into it)
      form.addEventListener('click', function (e) { if (e.target === form) mail.focus({ preventScroll: true }); });
      // (with the keyboard up the window keeps to the part of the screen still in sight, its middle and all)
      if (window.visualViewport) {
        var vvp = window.visualViewport, fit = function () {
          if (!narrow() || !box.classList.contains('is-open')) return;
          var up = window.innerHeight - vvp.height > 80 && vvp.scale < 1.05;
          box.style.height = up ? vvp.height + 'px' : '';
          box.style.top = up ? vvp.offsetTop + 'px' : '';
          box.style.bottom = up ? 'auto' : '';
        };
        vvp.addEventListener('resize', fit);
        vvp.addEventListener('scroll', fit);
      }
      // (the page behind stays where it is)
      ['wheel', 'touchmove'].forEach(function (n) { box.addEventListener(n, function (e) { e.preventDefault(); }, { passive: false }); });
      document.addEventListener('keydown', function (e) {
        if (!box.classList.contains('is-open')) return;
        if (e.key === 'Escape') { e.stopPropagation(); close(); return; }
        if (e.key.length === 1 && e.key !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey && document.activeElement === box) { mail.focus({ preventScroll: true }); return; }
        if (e.key !== 'Tab') return;
        var f = [].filter.call(box.querySelectorAll('input,button,a[href]'), function (n) { return n.offsetWidth > 0; });
        var i = f.indexOf(document.activeElement);
        if (e.shiftKey ? i <= 0 : i === f.length - 1 || i < 0) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); }
      }, true);
      return true;
    }
    function choose(z) {
      size = z;
      [].forEach.call(zz.children, function (b) { var on = b.__z === z; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      put('Size', z || 'Any');
      // (one size of a product that is otherwise in stock: the line names it)
      tt.textContent = cur.title + ' ';
      el('span', 'm2-so', tt, cur.soldOut ? '- SOLD OUT' : '- ' + (z ? 'SIZE ' + z + ' ' : '') + 'SOLD OUT');
    }
    function open(d, z) {
      if (!d || !build()) return false;
      cur = d;
      was = document.activeElement;
      clearTimeout(shut);
      // (sent before: the empty box again)
      if (done && getComputedStyle(done).display !== 'none') { done.style.display = 'none'; form.style.display = ''; }
      box.classList.remove('is-sent');
      if (send) { send.disabled = false; send.value = 'Submit'; }
      var color = d.color ? d.color.charAt(0).toUpperCase() + d.color.slice(1) : '';
      cc.textContent = color;
      cc.style.display = color ? '' : 'none';
      if (!color) tt.style.marginBottom = '16px'; else tt.style.marginBottom = '';
      zz.innerHTML = '';
      var outs = d.sizes.filter(function (s) { return s.out; });
      outs.forEach(function (s) {
        var b = btn('', zz, s.label);
        b.__z = s.label;
        b.addEventListener('click', function () { choose(size === s.label && d.soldOut ? '' : s.label); });
      });
      zz.style.display = outs.length > 1 ? '' : 'none';
      vv.href = P.product + '?product=' + encodeURIComponent(d.slug);
      vv.style.display = path === P.product && new URLSearchParams(location.search).get('product') === d.slug ? 'none' : '';
      put('Product', d.title);
      put('Colour', color);
      var hit = outs.filter(function (s) { return s.code === z || s.label === z; })[0];
      choose(hit ? hit.label : outs.length === 1 ? outs[0].label : '');
      [].forEach.call(document.querySelectorAll('.mh-tip,.m2h-label'), function (n) { n.classList.remove('is-on'); });
      box.classList.add('is-open');
      document.documentElement.classList.add('m2-still');   // (nothing drifts behind the blur)
      // (the box shows EMAIL until it is typed in; typing straight away goes into it, see the keys below)
      setTimeout(function () { try { box.focus({ preventScroll: true }); } catch (e) {} }, 60);
      return true;
    }
    function close() {
      if (!box) return;
      clearTimeout(shut);
      box.classList.remove('is-open');
      document.documentElement.classList.remove('m2-still');
      box.style.height = box.style.top = box.style.bottom = '';
      if (box.contains(document.activeElement)) document.activeElement.blur();
      if (was && was.focus && was !== document.body) try { was.focus({ preventScroll: true }); } catch (e) {}
    }
    return { open: open, close: close, build: build };
  })();

  // ------------------------------------------------------------------------------------------------ the product page (Webflow)
  // The page /motorella-product is laid out in Webflow (main[data-product-page]); every part that changes with the
  // product is marked with a custom attribute data-p, so it can be restyled, moved or renamed freely in Webflow:
  //   title, price, collection, description, color-name, stock, message, add, size-chart, size-chart-toggle,
  //   photos > photo (an image inside: one is kept as the model, one made per photo), dots > dot,
  //   swatches > swatch, sizes > size, others > other (an image, other-title, other-color, other-price inside),
  //   page-photo (the photo above the words: whatever image is set in Webflow, the same for every product).
  // The products come from one place, catalog() below: today the product cards on the shop page (as set in Webflow);
  // later Shopify, mapped into the same fields (title, collection, colour, colourways, price, description, photos,
  // sizes with their stock, size chart), with nothing on the page itself having to change.
  var PT_CSS = [
    '@media (hover:hover) and (pointer:fine){.pv-rail-view{cursor:grab}.pv-rail-view.is-drag{cursor:grabbing}.pv-rail-view.is-drag .pv-rail-item{pointer-events:none}}.pv-rail-item img{-webkit-user-drag:none;user-select:none}',
    '[data-product-page] [data-p=dot].is-on,[data-product-page] [data-p=swatch].is-on{opacity:1}',
    '[data-product-page] [data-p=dot]:hover{opacity:.6}[data-product-page] [data-p=swatch]:hover{opacity:.7}',
    '[data-product-page] [data-p=size]:hover,[data-product-page] [data-p=size].is-on,[data-product-page] [data-p=add]:hover,[data-product-page] [data-p=size-chart-toggle]:hover,[data-product-page] [data-p=size-chart-toggle].is-on{text-decoration:underline;text-underline-offset:2px}',
    '[data-product-page] [data-p=size].is-out{opacity:.45;text-decoration:line-through;cursor:pointer}',
    '@media (any-hover:hover){[data-product-page] [data-p=size].is-out:hover{opacity:.8;text-decoration:underline}}',
    '[data-product-page] [data-p=size-chart]:not(.is-open){display:none}',
    '[data-product-page] [data-p=photo] img,[data-product-page] [data-p=other] img{opacity:0;filter:blur(10px);transition:opacity .6s ease,filter .7s ease}',
    '[data-product-page] [data-p=photo] img.is-in,[data-product-page] [data-p=other] img.is-in{opacity:1;filter:none}',
    '[data-product-page] [data-p=other]{cursor:pointer}',
    '[data-product-page].is-loading [data-p]{visibility:hidden}',
    // (the piece turned by hand: a canvas laid exactly over its photo, FRONT and BACK under it)
    '[data-product-page] .m2-turn{position:relative}.m2-turn canvas{position:absolute;pointer-events:none;max-width:none;opacity:0}.m2-turn.is-live canvas{opacity:1}',
    '[data-product-page] [data-p=photo].m2-turn.is-live img{visibility:hidden}',
    '.m2-turn-hit{position:absolute;cursor:grab;touch-action:pan-y;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}.m2-turn-hit.is-held{cursor:grabbing}',
    '.m2-turn-w{position:absolute;left:0;right:0;display:flex;justify-content:center;gap:18px;font:400 9.5px/14px ' + F + ';text-transform:uppercase;pointer-events:none;opacity:0;transition:opacity .4s ease}.m2-turn.is-live .m2-turn-w{opacity:1}',
    '.m2-turn-w button{pointer-events:auto;padding:0;margin:0;background:none;border:0;cursor:pointer;font:inherit;text-transform:inherit;color:#8c8c8c;text-underline-offset:2px;text-decoration-thickness:1px;transition:color .25s ease}.m2-turn-w button.is-on{color:' + INK + ';text-decoration:underline}',
    '@media (any-hover:hover){.m2-turn-w button:hover{color:' + INK + '}}',
    '@media (max-width:767px){[data-product-page] .m2-turn{overflow:hidden;overflow:clip}.m2-turn-w{line-height:28px}}',
    '@media (min-width:768px){[data-product-page] [data-p=dots].is-gone{opacity:0;pointer-events:none}}',
    '@media (max-width:767px){[data-product-page] [data-p=photos]{scroll-snap-type:x mandatory;scrollbar-width:none}[data-product-page] [data-p=photos]::-webkit-scrollbar{display:none}[data-product-page] [data-p=photo]{scroll-snap-align:center;scroll-snap-stop:always}[data-product-page] [data-p=add]:hover{text-decoration:none}}'
  ].join('');

  // the products, in the shape the page fills from
  var catalogP = null;
  function catalog() {
    if (catalogP) return catalogP;
    catalogP = fetch(P.shop, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (html) {
      var doc = new DOMParser().parseFromString(html, 'text/html');
      return [].map.call(doc.querySelectorAll('.product-card'), productOfCard).filter(function (p) { return p.title; });
    });
    return catalogP;
  }
  function productOfCard(c) {
    function text(s, a) { var e = c.querySelector(s); var t = e && norm(e.textContent); return t || norm(c.getAttribute(a)); }
    var title = text('.product-title', 'data-product-title');
    var color = norm(c.getAttribute('data-product-color')).toLowerCase();
    var de = c.querySelector('.product-description'), desc = '';
    if (de) {
      var cl = de.cloneNode(true);
      [].forEach.call(cl.querySelectorAll('br'), function (b) { b.replaceWith('\n'); });
      desc = cl.textContent.replace(/[ \t]+/g, ' ').replace(/\n /g, '\n').trim();
    }
    var im = c.querySelector('.product-image');
    var flat = c.getAttribute('data-product-image-flat') || (im && im.getAttribute('src')) || '';
    var soldAll = isOut(c);
    var stockAll = parseInt(c.getAttribute('data-product-stock') || c.getAttribute('data-stock') || '', 10);
    return {
      title: title, color: color, colorHex: c.getAttribute('data-product-color-hex') || HEX[color] || '#8a8181',
      collection: norm(c.getAttribute('data-product-collection')) || 'Collection 01',
      price: text('.product-price', 'data-product-price'), desc: desc, flat: flat,
      imgs: [c.getAttribute('data-product-image-model'), flat, c.getAttribute('data-product-image-alt')].filter(function (u, i, a) { return u && a.indexOf(u) === i; }),
      back: c.getAttribute('data-product-image-alt') || '',
      sizes: [].map.call(c.querySelectorAll('[data-size]'), function (s) {
        var n = parseInt(s.getAttribute('data-stock') || '', 10);
        return { code: s.getAttribute('data-size'), label: norm(s.textContent) || s.getAttribute('data-size'),
          out: soldAll || sizeOut(s),
          stock: isNaN(n) ? null : n };
      }),
      soldOut: soldAll, stock: isNaN(stockAll) ? null : stockAll,
      chart: c.getAttribute('data-size-chart') || '', note: c.getAttribute('data-size-note') || '',
      slug: slugify(title + (color ? '-' + color : ''))
    };
  }

  // ---- a piece turned over by hand: its front and back photos, each given a little depth from its own outline, turned
  // together and twisted (the top leads, the rest follows). It works out everything from the two photos, so any product
  // with a flat photo and a back photo has it. Nothing is drawn unless it is in sight and moving.
  var turnOk = null;
  function turnable() {
    if (turnOk == null) { try { var c = document.createElement('canvas').getContext('webgl2'); turnOk = !!c; if (c) { var x = c.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); } } catch (e) { turnOk = false; } }
    return turnOk;
  }
  function turnOver(f, d) {
    var N = 24, M = 100, K = 1.36, dead = false, g = null, U = {}, raf = 0, last = 0, size = 0, need = 2, tex = [];
    var A = [], loose = 1, a = 0, v = 0, goal = 0, held = null, io = null, i;
    for (i = 0; i < N; i++) A.push(0);
    f.classList.add('m2-turn');
    var img = f.querySelector('img');
    img.removeAttribute('srcset');
    img.removeAttribute('sizes');
    img.loading = 'lazy';
    img.alt = d.title + ' — turn it over';
    img.onload = function () { img.classList.add('is-in'); place(); };
    img.src = d.flat;
    var cv = el('canvas', '', f), hit = el('div', 'm2-turn-hit', f), w = el('div', 'm2-turn-w', f);
    var bs = ['Front', 'Back'].map(function (n, k) { var b = btn('', w, n); b.addEventListener('click', function () { var t = Math.round(goal / Math.PI); if ((((t % 2) + 2) % 2) !== k) t += k ? 1 : -1; goal = t * Math.PI; mark(); kick(); }); return b; });
    function side() { return ((Math.round(goal / Math.PI) % 2) + 2) % 2; }
    function mark() { bs.forEach(function (b, k) { b.classList.toggle('is-on', k === side()); b.setAttribute('aria-pressed', k === side() ? 'true' : 'false'); }); }
    mark();
    // over the photo exactly: the photo's square inside its box
    function place() {
      if (dead) return;
      var W = img.offsetWidth, H = img.offsetHeight, s = Math.min(W, H);
      if (!s) return;
      var cx = img.offsetLeft + W / 2, cy = img.offsetTop + H / 2, c = s * K, nar = narrow(), hw = nar ? Math.min(s, f.clientWidth) * 0.82 : s;
      size = s;
      f.__at = { cx: cx, cy: cy, s: s };
      if (f.__placed) f.__placed(f.__at);
      cv.style.cssText = 'left:' + (cx - c / 2) + 'px;top:' + (cy - c / 2) + 'px;width:' + c + 'px;height:' + c + 'px';
      hit.style.cssText = 'left:' + (cx - hw / 2) + 'px;top:' + (cy - s / 2) + 'px;width:' + hw + 'px;height:' + s + 'px';
      w.style.top = Math.min(f.clientHeight - 30, cy + s / 2 + (nar ? 2 : 16)) + 'px';
      if (g) { var q = Math.round(c * Math.min(2, window.devicePixelRatio || 1)); if (cv.width !== q) { cv.width = cv.height = q; g.viewport(0, 0, q, q); } draw(); }
    }
    // how far each point stands off the middle: rounded from its distance to the outline
    function relief(im) {
      var n = 220, c = document.createElement('canvas'), x, p, D = new Float32Array(n * n), i, j, k, t;
      c.width = c.height = n;
      x = c.getContext('2d', { willReadFrequently: true });
      x.drawImage(im, 0, 0, n, n);
      p = x.getImageData(0, 0, n, n);
      function at(i, j) { return i < 0 || j < 0 || i >= n || j >= n ? 0 : D[j * n + i]; }
      for (k = 0; k < n * n; k++) D[k] = p.data[k * 4 + 3] > 127 ? 999 : 0;
      for (j = 0; j < n; j++) for (i = 0; i < n; i++) if (D[j * n + i]) D[j * n + i] = Math.min(D[j * n + i], at(i - 1, j) + 1, at(i, j - 1) + 1, at(i - 1, j - 1) + 1.41, at(i + 1, j - 1) + 1.41);
      for (j = n - 1; j >= 0; j--) for (i = n - 1; i >= 0; i--) if (D[j * n + i]) D[j * n + i] = Math.min(D[j * n + i], at(i + 1, j) + 1, at(i, j + 1) + 1, at(i + 1, j + 1) + 1.41, at(i - 1, j + 1) + 1.41);
      for (k = 0; k < n * n; k++) { t = 1 - Math.min(1, D[k] / (n * 0.1)); D[k] = Math.sqrt(Math.max(0, 1 - t * t)); }
      // (softened: three passes each way)
      var B = new Float32Array(n * n), r = 4;
      for (var pass = 0; pass < 6; pass++) {
        var h = pass % 2 === 0;
        for (j = 0; j < n; j++) {
          var sum = 0, q;
          for (q = -r; q <= r; q++) sum += q < 0 ? 0 : (h ? D[j * n + q] : D[q * n + j]);
          for (i = 0; i < n; i++) {
            B[h ? j * n + i : i * n + j] = sum / (2 * r + 1);
            sum += (i + r + 1 < n ? (h ? D[j * n + i + r + 1] : D[(i + r + 1) * n + j]) : 0) - (i - r >= 0 ? (h ? D[j * n + i - r] : D[(i - r) * n + j]) : 0);
          }
        }
        var s = D; D = B; B = s;
      }
      for (k = 0; k < n * n; k++) { p.data[k * 4] = p.data[k * 4 + 1] = p.data[k * 4 + 2] = D[k] * 255; p.data[k * 4 + 3] = 255; }
      x.putImageData(p, 0, 0);
      return c;
    }
    // each photo's outline, row by row: how far the piece reaches (l, r) and where its body is without the loose sleeves
    // (bl, br). The side turned away is drawn in behind the body of the one in front by these, so the two are always one
    // closed piece: nothing sticks out past the front, and seen from the side there is no gap between them
    var ROWS = 33, lines = [];
    function outline(im) {
      var n = 198, c = document.createElement('canvas'), x, p, i, j, o = [], prev = null;
      c.width = c.height = n;
      x = c.getContext('2d', { willReadFrequently: true });
      x.drawImage(im, 0, 0, n, n);
      p = x.getImageData(0, 0, n, n).data;
      var rows = [];
      for (j = 0; j < n; j++) {
        var sp = [], a = -1;
        for (i = 0; i <= n; i++) { var on = i < n && p[(j * n + i) * 4 + 3] > 100; if (on && a < 0) a = i; if (!on && a >= 0) { if (i - a > 2) sp.push([a, i]); a = -1; } }
        rows.push(sp);
      }
      // (the body is followed up and down from the row where it is widest near the middle)
      var body = new Array(n), start = Math.round(n * 0.3), pick = function (sp, ref) { var b = null, s = 0; sp.forEach(function (q) { var v = Math.min(q[1], ref[1]) - Math.max(q[0], ref[0]); if (v > s) { s = v; b = q; } }); return b; };
      var ref = [n * 0.4, n * 0.6], top = start, end = start;
      body[start] = pick(rows[start], ref) || ref;
      for (j = start + 1, prev = body[start]; j < n; j++) { var b = pick(rows[j], prev); if (b) { prev = b; end = j; } body[j] = b || [(prev[0] + prev[1]) / 2, (prev[0] + prev[1]) / 2]; }
      for (j = start - 1, prev = body[start]; j >= 0; j--) { b = pick(rows[j], prev); if (b) { prev = b; top = j; } body[j] = b || [(prev[0] + prev[1]) / 2, (prev[0] + prev[1]) / 2]; }
      for (i = 0; i < ROWS; i++) {
        var m = i / (ROWS - 1) * (n - 1), l = 1e9, r = -1, bl = -1, br = 1e9;
        for (j = Math.max(0, Math.floor(m - 4)); j <= Math.min(n - 1, m + 4); j++) {
          rows[j].forEach(function (q) { l = Math.min(l, q[0]); r = Math.max(r, q[1]); });
          bl = Math.max(bl, body[j][0]); br = Math.min(br, body[j][1]);
        }
        if (r < 0) { l = r = n / 2; }
        if (br < bl) bl = br = (bl + br) / 2;
        o.push(l / n, r / n, (bl + (br - bl) * 0.06) / n, (br - (br - bl) * 0.06) / n);
      }
      return { l: new Float32Array(o), y: [top / n, end / n] };
    }
    function start() {
      if (g || dead) return;
      g = cv.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true });
      if (!g) return;
      function sh(t, s) { var o = g.createShader(t); g.shaderSource(o, '#version 300 es\nprecision highp float;precision highp int;\n' + s); g.compileShader(o); return o; }
      var pr = g.createProgram();
      g.attachShader(pr, sh(g.VERTEX_SHADER, 'in vec2 p;uniform float A[' + N + '],bk;uniform vec4 E[' + ROWS + '],O[' + ROWS + '];uniform vec4 H;uniform sampler2D hz;out vec2 u;out float aw;out vec3 q;void main(){u=p;float z=textureLod(hz,p,0.).r;vec2 x=vec2((p.x-.5)*2.,(.5-p.y)*2.);if(bk>.5)x.x=-x.x;float sd=bk>.5?-1.:1.;' +
        // (the top leads; what is lower, and what is further out, follows)
        'float k=clamp(p.y*.72+abs(x.x)*.34,0.,.999)*' + (N - 1) + '.;int i=int(k);float t=mix(A[i],A[i+1],fract(k)),c=cos(t),s=sin(t),f=c*sd;' +
        // (full when it faces, slim seen from the side, its two edges tucked into one another there)
        'float sl=1.-smoothstep(0.,.55,abs(c)),d=(z*mix(.15,.074,sl)+.004-.038*sl)*sd;' +
        // (the side turned away draws in behind the body of the other, and is left out once it is quite hidden)
        'aw=f<-.6?0.:1.;if(f<0.){float n=smoothstep(0.,.42,-f),yy=mix(p.y,mix(H.z+.02,H.w-.02,clamp((p.y-H.x)/(H.y-H.x),0.,1.)),n);float r=clamp(p.y,0.,.9999)*' + (ROWS - 1) + '.,r2=clamp(yy,0.,.9999)*' + (ROWS - 1) + '.;int j=int(r),j2=int(r2);x.y=(.5-yy)*2.;vec4 e=(mix(E[j],E[j+1],fract(r))-.5)*2.,o=(mix(O[j2],O[j2+1],fract(r2))-.5)*2.;vec2 m=bk>.5?vec2(-e.y,-e.x):e.xy,g=bk>.5?o.zw:vec2(-o.w,-o.z);' +
        'float h=clamp((x.x-m.x)/max(m.y-m.x,.001),0.,1.);x.x=mix(x.x,mix(g.x,g.y,h),n);d*=1.-.55*n;}vec3 w=vec3(x.x*c+d*s,x.y,-x.x*s+d*c);q=w;float e=3.25/(3.4-w.z);gl_Position=vec4(w.xy*e/' + K.toFixed(2) + ',-w.z*.3,1.);}'));
      g.attachShader(pr, sh(g.FRAGMENT_SHADER, 'in vec2 u;in float aw;in vec3 q;uniform sampler2D im;out vec4 F;void main(){vec4 c=texture(im,u);if(c.a<.04||aw<.01)discard;float n=abs(normalize(cross(dFdx(q),dFdy(q))).z);vec3 k=c.rgb/max(c.a,.01)*mix(.74,1.,smoothstep(0.,.55,n));float e=fwidth(c.a),a=e>.4?step(.3,c.a):clamp((c.a-.5)/max(e,.0001)+.5,0.,1.);F=vec4(k*a,a);}'));
      g.linkProgram(pr);
      if (!g.getProgramParameter(pr, g.LINK_STATUS)) { g = null; return; }
      g.useProgram(pr);
      var V = [], I = [], x, y, o;
      for (y = 0; y <= M; y++) for (x = 0; x <= M; x++) V.push(x / M, y / M);
      for (y = 0; y < M; y++) for (x = 0; x < M; x++) { o = y * (M + 1) + x; I.push(o, o + 1, o + M + 1, o + 1, o + M + 2, o + M + 1); }
      g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
      g.bufferData(g.ARRAY_BUFFER, new Float32Array(V), g.STATIC_DRAW);
      var l = g.getAttribLocation(pr, 'p');
      g.enableVertexAttribArray(l);
      g.vertexAttribPointer(l, 2, g.FLOAT, false, 0, 0);
      g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, g.createBuffer());
      g.bufferData(g.ELEMENT_ARRAY_BUFFER, new Uint16Array(I), g.STATIC_DRAW);
      U = { A: g.getUniformLocation(pr, 'A'), bk: g.getUniformLocation(pr, 'bk'), E: g.getUniformLocation(pr, 'E'), O: g.getUniformLocation(pr, 'O'), H: g.getUniformLocation(pr, 'H'), im: g.getUniformLocation(pr, 'im'), hz: g.getUniformLocation(pr, 'hz'), n: I.length };
      g.enable(g.DEPTH_TEST);
      g.enable(g.SAMPLE_ALPHA_TO_COVERAGE);
      function put(k, src, soft) {
        var t = tex[k] = g.createTexture();
        g.activeTexture(g.TEXTURE0 + k);
        g.bindTexture(g.TEXTURE_2D, t);
        g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
        g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, src);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
        if (soft) g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR);
        else { g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); }
      }
      [d.flat, d.back].forEach(function (u, k) {
        // (a photo already kept by the browser without leave to be read is asked for once more under another name)
        function get(url, again) {
          var m = new Image();
          m.crossOrigin = 'anonymous';
          m.onload = function () {
            if (dead || !g) return;
            try { put(k * 2, m); put(k * 2 + 1, relief(m), true); lines[k] = outline(m); if (!k) { f.__lines = lines[0].l; if (f.__placed && f.__at) f.__placed(f.__at); } } catch (e) { return; }
            if (!--need) { place(); f.classList.add('is-live'); }
          };
          m.onerror = function () { if (again && !dead) get(url + (url.indexOf('?') < 0 ? '?' : '&') + 'turn=1', false); };
          m.src = url;
        }
        get(u, true);
      });
    }
    function draw() {
      if (f.__turned) f.__turned(A);
      if (!g || need) return;
      g.clearColor(0, 0, 0, 0);
      g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT);
      g.uniform1fv(U.A, A);
      for (var k = 0; k < 2; k++) { g.uniform1f(U.bk, k); g.uniform4fv(U.E, lines[k].l); g.uniform4fv(U.O, lines[1 - k].l); g.uniform4f(U.H, lines[k].y[0], lines[k].y[1], lines[1 - k].y[0], lines[1 - k].y[1]); g.uniform1i(U.im, k * 2); g.uniform1i(U.hz, k * 2 + 1); g.drawElements(g.TRIANGLES, U.n, g.UNSIGNED_SHORT, 0); }
    }
    function step(t) {
      raf = 0;
      if (dead) return;
      var dt = Math.min(34, last ? t - last : 16), q;
      last = t;
      // (the first version's movement, unchanged: a loose spring for the turn, and each row following the one above it.
      // While it is held the rows follow in step with how far the hand turns it, so a quicker swipe twists it no harder)
      if (held) { a = held.a; v = held.v; loose = 0; }
      else { for (q = 0; q < 4; q++) { v += ((goal - a) * 0.00003 - v * 0.0062) * dt / 4; a += v * dt / 4; } loose = Math.min(1, loose + dt / 220); }
      var ease = 3.6 / (size || 400) / per(), tau = 17 * (ease + (1 - ease) * loose);
      A[0] = a;
      for (q = 1; q < N; q++) A[q] = A[q - 1] + (A[q] - A[q - 1]) * Math.exp(-dt / tau);
      if (!held && Math.abs(goal - a) < 0.0006 && Math.abs(v) < 0.00002 && Math.abs(A[N - 1] - a) < 0.0006) { for (q = 0; q < N; q++) A[q] = a = goal; v = 0; last = 0; draw(); return; }
      draw();
      raf = requestAnimationFrame(step);
    }
    function kick() { if (!raf && !need) { last = 0; raf = requestAnimationFrame(step); } }
    // ---- the hand. Once it has the piece it keeps it until it lets go, wherever it wanders, up, down or off the picture:
    // on a phone the first few pixels say whether this is a turn or a scroll of the page, and a turn stays a turn.
    // (half a turn is a swipe of about 300 pixels with a mouse, about half the width of a phone)
    function per() { return Math.PI / Math.min(300, (size || 400) * 0.55); }
    function grab(id, x, t) { held = { id: id, x: x, a: a, from: a, face: Math.round(goal / Math.PI), v: 0, t: t }; hit.classList.add('is-held'); kick(); }
    function pull(x, t) {
      var m = (x - held.x) * per(), dt = Math.max(4, t - held.t);
      held.x = x; held.t = t; held.a += m; held.v = held.v * 0.6 + m / dt * 0.4;
      goal = held.a; mark();
    }
    // let go, it carries on at the first version's strength, however little the hand had to move to turn it: one swipe
    // turns it over once, to the next side and no further, and a short quick one is enough. Only a hand that has taken it
    // more than right round goes on from there
    function drop(t) {
      if (!held) return;
      var P = Math.PI, s = t - held.t > 90 ? 0 : Math.max(-0.03, Math.min(0.03, held.v)), way = s < 0 ? -1 : 1;
      var by = held.a - held.from, k = 3.6 / (size || 400) / per();
      var n = Math.round((held.a + Math.max(-2.4, Math.min(2.4, s * k * 240))) / P);
      if (Math.abs(by) < P * 1.3) {
        n = Math.max(held.face - 1, Math.min(held.face + 1, n));
        if (n === held.face && Math.abs(s) > per() * 0.35 && by * way > 0.2) n += way;
      }
      goal = n * P;
      a = held.a;
      v = way * Math.min(Math.abs(s), Math.abs(goal - a) * 0.0036 + 0.0016);
      held = null;
      hit.classList.remove('is-held');
      mark(); kick();
    }
    hit.addEventListener('pointerdown', function (e) {
      if (need || held || e.pointerType === 'touch' || (e.pointerType === 'mouse' && e.button)) return;
      e.preventDefault();
      grab(e.pointerId, e.clientX, e.timeStamp);
      try { hit.setPointerCapture(e.pointerId); } catch (x) {}
    });
    ['mousedown', 'dragstart', 'selectstart'].forEach(function (n) { hit.addEventListener(n, function (e) { e.preventDefault(); }); });
    function mv(e) { if (held && e.pointerId === held.id) { if (e.pointerType === 'mouse' && !e.buttons) drop(e.timeStamp); else pull(e.clientX, e.timeStamp); } }
    function up(e) { if (held && e.pointerId === held.id) drop(e.timeStamp); }
    window.addEventListener('pointermove', mv);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    // (fingers)
    var tap = null;
    function mine(e) { for (var i = 0; i < e.changedTouches.length; i++) if (tap && e.changedTouches[i].identifier === tap.id) return e.changedTouches[i]; return null; }
    hit.addEventListener('touchstart', function (e) {
      if (need || tap || e.touches.length > 1) return;
      var t = e.changedTouches[0];
      tap = { id: t.identifier, x: t.clientX, y: t.clientY, on: false };
    }, { passive: true });
    hit.addEventListener('touchmove', function (e) {
      var t = mine(e);
      if (!t) return;
      if (!tap.on) {
        var dx = Math.abs(t.clientX - tap.x), dy = Math.abs(t.clientY - tap.y);
        if (dx < 4 && dy < 4) return;
        if (dy > dx * 1.7) { tap = null; return; }   // (a scroll)
        tap.on = true;
        grab('t', t.clientX, e.timeStamp);
      }
      if (e.cancelable) e.preventDefault();
      if (held) pull(t.clientX, e.timeStamp);
    }, { passive: false });
    ['touchend', 'touchcancel'].forEach(function (n) { hit.addEventListener(n, function (e) { if (mine(e)) { if (tap.on) drop(e.timeStamp); tap = null; } }); });
    // (two fingers sideways on a trackpad)
    var quiet = 0;
    hit.addEventListener('wheel', function (e) {
      if (need || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      if (!held) grab('w', 0, e.timeStamp);
      if (held.id !== 'w') return;
      pull(held.x - e.deltaX * (e.deltaMode ? 16 : 1) * 0.6, e.timeStamp);
      clearTimeout(quiet);
      quiet = setTimeout(function () { if (held && held.id === 'w') { held.v = 0; drop(held.t); } }, 130);
    }, { passive: false });
    // (made ready as it comes near, and never turned by anything but the hand)
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.disconnect(); start(); } }); }, { rootMargin: '80% 80% 80% 80%' });
      io.observe(f);
    } else start();
    var ro = 'ResizeObserver' in window ? new ResizeObserver(place) : null;
    if (ro) { ro.observe(f); ro.observe(img); }
    return { kill: function () { dead = true; window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); cancelAnimationFrame(raf); if (io) io.disconnect(); if (ro) ro.disconnect(); if (g) { var x = g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); } } };
  }

  function productTemplate(root) {
    var st = el('style');
    st.textContent = PT_CSS;
    document.head.appendChild(st);
    document.documentElement.classList.add('m2-pmode', 'm2-ptpl');
    function q(k, inside) { return (inside || root).querySelector('[data-p="' + k + '"]'); }
    function all(k, inside) { return [].slice.call((inside || root).querySelectorAll('[data-p="' + k + '"]')); }
    // a list's first item is the model for the rest: kept aside, the list emptied, a copy made per item
    function model(k) {
      var items = all(k);
      if (!items.length) return null;
      var m = items[0].cloneNode(true);
      items.forEach(function (n) { n.parentNode.removeChild(n); });
      return m;
    }
    var holders = {};
    ['photo', 'dot', 'swatch', 'size', 'other'].forEach(function (k) {
      var first = q(k);
      holders[k] = first ? first.parentNode : null;
    });
    var models = { photo: model('photo'), dot: model('dot'), swatch: model('swatch'), size: model('size'), other: model('other') };
    var view = q('others'), others = null;
    var bar = el('div', 'm2p-bar', document.body);
    var list = [], cur = null, sel = null, turn = null, baseTitle = document.title;
    root.classList.add('is-loading');

    function setText(k, v, hideEmpty) {
      all(k).forEach(function (n) { n.textContent = v || ''; if (hideEmpty) n.style.display = v ? '' : 'none'; });
    }
    function setImg(img, u, alt) {
      if (!img) return;
      img.removeAttribute('srcset');
      img.removeAttribute('sizes');
      img.classList.remove('is-in');
      img.onload = function () { img.classList.add('is-in'); };
      img.alt = alt || '';
      img.src = u;
      if (img.complete && img.naturalWidth) requestAnimationFrame(function () { img.classList.add('is-in'); });
    }
    function stockWords(d) {
      if (d.soldOut || (d.sizes.length && d.sizes.every(function (s) { return s.out; }))) return 'Sold out';
      var n = d.stock;
      if (n == null && d.sizes.some(function (s) { return s.stock != null; })) n = d.sizes.reduce(function (a, s) { return a + (s.stock || 0); }, 0);
      if (n != null && n > 0 && n <= 5) return 'Only ' + n + ' left';
      return 'In stock';
    }

    // the last photo, the piece turned over by hand: it can be switched off under Preferences, and comes and goes with its
    // square while the rest of the page stays as it is
    var shotsNow = [], dotOf = null;
    function turnShot(d, shots) {
      if (!XP.turn || !d.flat || !d.back || d.back === d.flat || !turnable()) return null;
      var tf = models.photo.cloneNode(true);
      if (tf.tagName === 'IMG' || !tf.querySelector('img')) return null;
      holders.photo.appendChild(tf);
      shots.push(tf);
      turn = turnOver(tf, d);
      return tf;
    }
    function turnSet(chosen) {
      if (!chosen || !cur || !holders.photo || !models.photo) return;
      if (XP.turn && !turn) {
        var f = turnShot(cur, shotsNow);
        if (f && dotOf) dotOf(f, shotsNow.length - 1);
      } else if (!XP.turn && turn) {
        var g = shotsNow.pop(), b = holders.dot && holders.dot.querySelector('.m2-turn-dot');
        turn.kill();
        turn = null;
        g.parentNode.removeChild(g);
        if (b) b.parentNode.removeChild(b);
      } else return;
      var dots = holders.dot && (q('dots') || holders.dot);
      if (dots) dots.style.display = shotsNow.length < 2 ? 'none' : '';
      sealOn(shotsNow[shotsNow.length - 1], !!turn);
      if (H.onMove) H.onMove();
      markMove();
    }

    function render(d) {
      cur = d;
      sel = null;
      all('title').forEach(function (n) { titled(n, d.title, d.soldOut); });
      all('add').forEach(function (n) {
        if (n.__m2t == null) n.__m2t = norm(n.textContent) || 'Add to cart';
        n.textContent = d.soldOut ? 'Notify me' : n.__m2t;
      });
      setText('collection', d.collection, true);
      setText('price', usd(d.price));
      setText('description', d.desc, true);
      setText('color-name', d.color ? d.color.charAt(0).toUpperCase() + d.color.slice(1) : '—');
      setText('stock', stockWords(d));
      setText('message', '');
      document.title = d.title + ' — motorella';

      // the photos and their squares
      var shots = shotsNow = [];
      if (holders.photo && models.photo) {
        holders.photo.innerHTML = '';
        d.imgs.forEach(function (u, i) {
          var f = models.photo.cloneNode(true);
          holders.photo.appendChild(f);
          var img = f.tagName === 'IMG' ? f : f.querySelector('img');
          setImg(img, u, d.title + ' — ' + (i + 1));
          if (img && i > 1) img.loading = 'lazy';
          shots.push(f);
        });
        // one more at the end, for a piece with a photo of its front and its back: the piece itself, turned over by hand
        if (turn) { turn.kill(); turn = null; }
        turnShot(d, shots);
        sealOn(shots[shots.length - 1], !!turn);
      }
      if (holders.dot && models.dot) {
        holders.dot.innerHTML = '';
        dotOf = function (f, i) {
          var b = models.dot.cloneNode(true);
          b.style.backgroundColor = d.colorHex;
          b.setAttribute('role', 'button');
          b.setAttribute('aria-label', 'Picture ' + (i + 1));
          if (f.classList.contains('m2-turn')) { b.classList.add('m2-turn-dot'); b.setAttribute('aria-label', 'Turn it over'); }
          b.addEventListener('click', function () { goShot(i); });
          holders.dot.appendChild(b);
        };
        shots.forEach(dotOf);
        var dots = q('dots') || holders.dot;
        dots.style.display = shots.length < 2 ? 'none' : '';
      }

      // the colourways of the same product
      var fam = [], seen = {};
      list.forEach(function (x) {
        if (x.title.toLowerCase() !== d.title.toLowerCase() || seen[x.color]) return;
        seen[x.color] = 1;
        fam.push(x);
      });
      if (holders.swatch && models.swatch) {
        holders.swatch.innerHTML = '';
        fam.forEach(function (x) {
          var s = models.swatch.cloneNode(true);
          s.style.backgroundColor = x.colorHex;
          s.classList.toggle('is-on', x.slug === d.slug);
          s.title = (x.color || '').toUpperCase();
          s.setAttribute('role', 'button');
          s.setAttribute('aria-label', x.color || 'colour');
          s.addEventListener('click', function () { if (x.slug !== d.slug) go(x.slug, true); });
          holders.swatch.appendChild(s);
        });
      }

      // the sizes
      var sizeBtns = [];
      if (holders.size && models.size) {
        holders.size.innerHTML = '';
        d.sizes.forEach(function (s) {
          var b = models.size.cloneNode(true);
          b.textContent = s.label;
          b.setAttribute('role', 'button');
          b.classList.toggle('is-out', !!s.out);
          b.addEventListener('click', function () { if (s.out) notify.open(d, s.code || s.label); else pick(s); });
          holders.size.appendChild(b);
          sizeBtns.push(b);
        });
      }

      // the size chart, folded
      var chart = q('size-chart'), tog = q('size-chart-toggle');
      if (chart) {
        chart.innerHTML = '';
        chart.classList.remove('is-open');
        var has = sizeChart(chart, d.chart, d.note);
        if (tog) {
          var wrap = tog.parentNode && tog.parentNode !== root ? tog.parentNode : tog;
          wrap.style.display = has ? '' : 'none';
          tog.classList.remove('is-on');
        }
      }

      // the phone's size and add, held at the foot of the screen
      bar.innerHTML = '';
      bar.classList.remove('is-pick');
      var opts = el('div', 'm2p-bar-opts', bar);
      var barSize = btn('m2p-bar-size', bar, 'Select size');
      var barAdd = btn('m2p-bar-add', bar, d.soldOut ? 'Notify me' : 'Add to cart');
      if (d.soldOut) barSize.style.display = 'none';
      var optBtns = d.sizes.map(function (s) {
        var b = btn('', opts, s.label);
        if (s.out) b.disabled = true;
        b.addEventListener('click', function () { pick(s); bar.classList.remove('is-pick'); });
        return b;
      });
      barSize.addEventListener('click', function () { bar.classList.toggle('is-pick'); });
      barAdd.addEventListener('click', function () {
        if (d.soldOut) { notify.open(d); return; }
        if (!sel) { bar.classList.add('is-pick'); barSize.textContent = 'Select a size'; return; }
        addNow();
      });
      function pick(s) {
        sel = s;
        sizeBtns.forEach(function (b, i) { b.classList.toggle('is-on', d.sizes[i] === s); });
        optBtns.forEach(function (b, i) { b.classList.toggle('is-on', d.sizes[i] === s); });
        barSize.textContent = 'Size: ' + s.label;
        setText('message', '');
      }
      var open = d.sizes.filter(function (s) { return !s.out; });
      if (open.length === 1 && d.sizes.length === 1) pick(open[0]);

      // the other products
      if (holders.other && models.other) {
        if (others) { others.kill(); others = null; }
        holders.other.innerHTML = '';
        var done = {}, rest = [];
        done[d.slug] = 1;
        list.forEach(function (x) { if (!done[x.slug]) { done[x.slug] = 1; rest.push(x); } });
        var make = function (x) {
          var it = models.other.cloneNode(true);
          if (it.tagName === 'A') it.href = P.product + '?product=' + encodeURIComponent(x.slug);
          setImg(it.querySelector('img'), x.flat, '');
          var im = it.querySelector('img');
          if (im) im.loading = 'lazy';
          [['other-title', x.title], ['other-color', x.color ? x.color.charAt(0).toUpperCase() + x.color.slice(1) : ''], ['other-price', x.price]].forEach(function (p) {
            [].forEach.call(it.querySelectorAll('[data-p="' + p[0] + '"]'), function (n) { if (p[0] === 'other-title') titled(n, p[1], x.soldOut); else n.textContent = p[1]; });
          });
          it.addEventListener('click', function (e) { e.preventDefault(); go(x.slug, true); });
          holders.other.appendChild(it);
          return it;
        };
        if (view) others = othersRow(view.parentNode, view, holders.other, rest, make, function () { return document.documentElement.classList.contains('m2-still'); });
        else rest.forEach(make);
      }

      // which picture is in view: its square lights up
      function active() {
        var best = 0, bd = Infinity, stack = holders.photo;
        if (!stack || !shots.length) return;
        if (narrow()) best = Math.round(stack.scrollLeft / (stack.clientWidth || 1));
        else {
          var mid = window.innerHeight / 2;
          shots.forEach(function (f, i) {
            var r = f.getBoundingClientRect();
            var dd = Math.abs(r.top + r.height / 2 - mid);
            if (dd < bd) { bd = dd; best = i; }
          });
          var sr = stack.getBoundingClientRect(), dts = q('dots');
          if (dts) dts.classList.toggle('is-gone', sr.bottom < window.innerHeight * 0.55 || sr.top > window.innerHeight * 0.45);
        }
        if (holders.dot) [].forEach.call(holders.dot.children, function (b, i) { b.classList.toggle('is-on', i === best); });
      }
      function goShot(i) {
        var f = shots[i];
        if (!f) return;
        if (narrow()) holders.photo.scrollTo({ left: f.offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
        else window.scrollTo({ top: window.scrollY + f.getBoundingClientRect().top, behavior: reduce ? 'auto' : 'smooth' });
      }
      H.onMove = function () { requestAnimationFrame(active); };
      active();
      setTimeout(active, 120);
      root.classList.remove('is-loading');
    }

    function addNow() {
      if (!cur) return;
      if (cur.soldOut) { notify.open(cur); return; }
      if (!sel) { setText('message', 'Select a size'); return; }
      Cart.add({ id: cur.slug, title: cur.title, price: cur.price, image: cur.flat, size: sel.code || sel.label, color: cur.color });
      setText('message', 'Added — ' + sel.label);
      if (cartUI) cartUI.open(true);
    }
    all('add').forEach(function (a) {
      a.setAttribute('role', 'button');
      a.addEventListener('click', function (e) { e.preventDefault(); addNow(); });
    });
    var tg = q('size-chart-toggle');
    if (tg) tg.addEventListener('click', function () {
      var ch = q('size-chart');
      if (!ch) return;
      var on = !ch.classList.contains('is-open');
      ch.classList.toggle('is-open', on);
      tg.classList.toggle('is-on', on);
    });
    if (holders.photo) holders.photo.addEventListener('scroll', function () { if (H.onMove) H.onMove(); }, { passive: true });
    window.addEventListener('scroll', function () { if (H.onMove) H.onMove(); }, { passive: true });
    window.addEventListener('resize', function () { if (H.onMove) H.onMove(); });

    function bySlug(s) { return list.filter(function (x) { return x.slug === s; })[0] || null; }
    function go(slug, push) {
      var d = bySlug(slug) || list[0];
      if (!d) return;
      if (push) history.pushState({ m2p: d.slug }, '', P.product + '?product=' + encodeURIComponent(d.slug));
      render(d);
      if (push) window.scrollTo(0, 0);
      setTimeout(ink, 60);
    }
    window.addEventListener('popstate', function () {
      var s = new URLSearchParams(location.search).get('product');
      if (s) go(s, false);
    });
    xpWhen('turn', turnSet);
    xpWhen('seal sealColor', function (chosen) { if (chosen) { if (sealNow && XP.seal) sealNow.set(XP.sealColor); else seal(); } });
    catalog().then(function (ps) {
      list = ps;
      if (!list.length) { root.classList.remove('is-loading'); return; }
      go(new URLSearchParams(location.search).get('product') || list[0].slug, false);
    }).catch(function () { root.classList.remove('is-loading'); });
  }

  // ------------------------------------------------------------------------------------------------ the size chart
  // From the card's data-size-chart: rows split by ;, cells by , (the first row the sizes, the first cell of each row
  // the measurement), the values in inches ("16.5 IN"). Shown in inches or centimetres; the choice is remembered.
  function sizeChart(host, raw, note) {
    var rows = (raw || '').split(';').map(function (r) { return r.split(',').map(norm); }).filter(function (r) { return r.length && r[0]; });
    var notes = (note || '').split('|').map(norm).filter(Boolean);
    if (!rows.length && !notes.length) return false;
    if (rows.length) {
      var units = el('div', 'm2sc-units', host);
      var bIn = btn('', units, 'Inches');
      el('i', '', units);
      var bCm = btn('', units, 'CM');
      var g = el('div', 'm2sc', host);
      var cols = rows[0].length;
      g.style.gridTemplateColumns = 'minmax(84px,auto) repeat(' + (cols - 1) + ',1fr)';
      var cells = [];
      rows.forEach(function (r, ri) {
        for (var ci = 0; ci < cols; ci++) {
          var v = r[ci] || '';
          var c = el('div', (ri === 0 ? 'is-h' : '') + (ci === 0 ? ' is-l is-h' : ''), g);
          c.__r = ri; c.__c = ci; c.__v = v;
          cells.push(c);
        }
      });
      var unit = store('motorella_units') === 'cm' ? 'cm' : 'in';
      var paint = function () {
        bIn.classList.toggle('is-on', unit === 'in');
        bCm.classList.toggle('is-on', unit === 'cm');
        cells.forEach(function (c) {
          if (c.__r === 0 || c.__c === 0) { c.textContent = c.__v; return; }
          var m = /^([\d.]+)\s*(in|inch|inches|")?$/i.exec(c.__v);
          if (!m) { c.textContent = c.__v; return; }
          var n = parseFloat(m[1]);
          c.textContent = unit === 'cm' ? (Math.round(n * 2.54 * 10) / 10).toFixed(1) : String(n);
        });
      };
      bIn.addEventListener('click', function () { unit = 'in'; store('motorella_units', 'in'); paint(); });
      bCm.addEventListener('click', function () { unit = 'cm'; store('motorella_units', 'cm'); paint(); });
      paint();
      var lit = function (at) {
        cells.forEach(function (c) {
          var on = at && (c.__r === at.__r || c.__c === at.__c) && !(at.__r === 0 && at.__c === 0);
          c.classList.toggle('is-hl', !!on);
          c.classList.toggle('is-at', c === at && at.__r > 0 && at.__c > 0);
        });
      };
      g.addEventListener('pointerover', function (e) { var c = e.target.closest('.m2sc > div'); if (c) lit(c); });
      g.addEventListener('pointerleave', function () { lit(null); });
    }
    if (notes.length) {
      var n2 = el('div', 'm2sc-note', host);
      notes.forEach(function (l) { el('div', '', n2, l); });
    }
    return true;
  }

  // ------------------------------------------------------------------------------------------------ cookies
  // A notice at the foot of the screen on a first visit, and again once someone has been away for half a year. The
  // choice is kept (window.MotorellaConsent.get() reads it; anything that tracks should wait for it).
  var KEEP = 182 * 24 * 3600 * 1000;
  function cookies() {
    var saved = store(CONSENT_KEY);
    window.MotorellaConsent = {
      get: function () { return store(CONSENT_KEY); },
      // (reopened from the footer's Preferences: the notice opens on its choices)
      open: function () { show(true); var k = document.querySelector('.m2k'); if (k && !k.classList.contains('is-more') && k.__m2more) k.__m2more(); }
    };
    // anything marked data-consent, or linking to #preferences (the footer's Preferences), reopens the choices
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('[data-consent],a[href$="#preferences"]');
      if (!a) return;
      e.preventDefault();
      e.stopPropagation();
      window.MotorellaConsent.open();
    }, true);
    if (saved && saved.t && Date.now() - saved.t < KEEP) return;
    function show(force) {
      if (document.querySelector('.m2k')) { document.querySelector('.m2k').classList.add('is-open'); return; }
      var k = el('div', 'm2k');
      k.setAttribute('role', 'dialog');
      k.setAttribute('aria-label', 'Cookie notice');
      var head = el('div', 'm2k-head', k);
      el('b', '', head, 'Notice');
      var x = btn('m2k-x', head, '×');
      x.setAttribute('aria-label', 'Close and continue without accepting');
      var pol = window.MOTORELLA_POLICY || {};
      var p1 = el('p', '', k);
      p1.appendChild(document.createTextNode('Motorella and selected partners collect personal information as set out in the '));
      if (pol.privacy) { var a1 = el('a', '', p1, 'privacy policy'); a1.href = pol.privacy; } else p1.appendChild(document.createTextNode('privacy policy'));
      p1.appendChild(document.createTextNode(', and use cookies and similar technologies for technical purposes and, with your consent, for functionality, experience, measurement and marketing (personalised ads), as set out in the '));
      if (pol.cookies) { var a2 = el('a', '', p1, 'cookie policy'); a2.href = pol.cookies; } else p1.appendChild(document.createTextNode('cookie policy'));
      p1.appendChild(document.createTextNode('.'));
      var p2 = el('p', '', k);
      p2.appendChild(document.createTextNode('You can give, refuse or withdraw your consent at any time from the '));
      var pref = btn('', p2, 'preferences');
      p2.appendChild(document.createTextNode('. Refusing may make related features unavailable.'));
      el('p', '', k, 'Choose “Accept” to consent. Choose “Reject”, or close this notice, to carry on without accepting.');
      var prefs = el('div', 'm2k-prefs', k);
      var opts = el('div', 'm2k-opts', el('div', '', prefs));
      var boxes = {};
      [['necessary', 'Necessary', true], ['functionality', 'Functionality'], ['experience', 'Experience'], ['measurement', 'Measurement'], ['marketing', 'Marketing']].forEach(function (o) {
        var lab = el('label', '', opts);
        var cb = el('input', '', lab);
        cb.type = 'checkbox';
        cb.checked = !!o[2] || !!(saved && saved.prefs && saved.prefs[o[0]]);
        if (o[2]) { cb.disabled = true; }
        lab.appendChild(document.createTextNode(o[1]));
        if (o[2]) el('small', '', lab, '(always on)');
        boxes[o[0]] = cb;
      });
      // (everything a visitor can change about the site, kept folded away until asked for; it counts at once)
      if (!LANDING) {
        var ex = btn('m2k-exp', prefs.firstChild);
        ex.innerHTML = 'Expand<i>+</i>';
        ex.setAttribute('aria-expanded', 'false');
        var fold = el('div', 'm2e-w', prefs.firstChild), t = 0;
        settings(el('div', '', fold));
        ex.addEventListener('click', function () {
          var on = !k.classList.contains('is-exp');
          fold.classList.add('m2e-go');
          clearTimeout(t);
          t = setTimeout(function () { fold.classList.remove('m2e-go'); }, 480);
          k.classList.toggle('is-exp', on);
          ex.innerHTML = (on ? 'Collapse<i>−' : 'Expand<i>+') + '</i>';
          ex.setAttribute('aria-expanded', on ? 'true' : 'false');
        });
      }
      var row = el('div', 'm2k-row', k);
      var more = btn('m2k-more', row, 'Learn more and customise');
      var right = el('span', '', row);
      var no = btn('m2k-no', right, 'Reject');
      var yes = btn('m2k-yes', right, 'Accept');
      document.body.appendChild(k);
      function keep(choice, prefsObj) {
        store(CONSENT_KEY, { choice: choice, prefs: prefsObj, t: Date.now() });
        k.classList.remove('is-open');
        document.dispatchEvent(new CustomEvent('motorella:consent', { detail: prefsObj }));
      }
      function all(v) { var o = {}; Object.keys(boxes).forEach(function (n) { o[n] = n === 'necessary' ? true : v; }); return o; }
      function picked() { var o = {}; Object.keys(boxes).forEach(function (n) { o[n] = boxes[n].checked; }); return o; }
      var toggle = function () {
        var on = !k.classList.contains('is-more');
        k.classList.toggle('is-more', on);
        more.textContent = on ? 'Save my choices' : 'Learn more and customise';
      };
      more.addEventListener('click', function () { if (k.classList.contains('is-more')) keep('custom', picked()); else toggle(); });
      pref.addEventListener('click', function () { if (!k.classList.contains('is-more')) toggle(); });
      k.__m2more = toggle;
      no.addEventListener('click', function () { keep('reject', all(false)); });
      x.addEventListener('click', function () { keep('reject', all(false)); });
      yes.addEventListener('click', function () { keep('accept', all(true)); });
      requestAnimationFrame(function () { requestAnimationFrame(function () { k.classList.add('is-open'); }); });
    }
    // after the landing page's film, if it has one; elsewhere a moment after the page settles
    var n = 0;
    (function wait() {
      if (LANDING && window.__mlIntro && !window.__mlIntroDone && n++ < 60) { setTimeout(wait, 500); return; }
      setTimeout(show, LANDING ? 1400 : 1200);
    })();
  }

  // ------------------------------------------------------------------------------------------------ the policy pages,
  // About, the footer's links and the Nullwrk credits
  // The pages live at their own addresses (blank Webflow pages); this draws them. A Rich Text block with the class
  // page-text on one of them replaces the words written here, so they can be edited in Webflow. The Nullwrk photo is the
  // image with the class nullwrk-photo on the About page (changed in Webflow each collection); until one is set, the
  // stand-in below is used.
  var NW = {
    photo: 'https://d2ol7oe51mr4n9.cloudfront.net/user_37rM5MKDTigahhjI4yQJMOQzK2I/623f35eb-3a08-444e-8400-140518c5fc3f.jpg',
    mail: 'info@motorella.com',
    ig: 'https://www.instagram.com/nullwrk/',
    brandIg: 'https://www.instagram.com/motorella.us/',
    wordmark: 'https://cdn.prod.website-files.com/695c3941708641fce1ce0631/6a7f74143218ec332b9b795f_mobile%20logo.png'
  };
  var DOCS = {};
  DOCS[P.privacy] = {
    title: 'Privacy Policy',
    lead: 'Privacy Policy – Motorella',
    intro: ['At Motorella, we keep the personal data you share with us to what is needed to run this website and our store, and we look after it. This policy explains what we collect when you use this website (the “Website”), why we collect it, who we share it with and the choices you have.'],
    parts: [
      ['1. Who we are', ['This Website and the Motorella online store are operated by Motorella (“Motorella”, “we”, “us”). Orders ship from Los Angeles, California. For any question about this policy or your data, contact us at ' + NW.mail + '.']],
      ['2. Information we collect', ['We collect information in the following ways:', '– When you place an order: your name, email address, shipping and billing address, phone number and the items you buy.', '– When you sign up for our newsletter or text messages: your email address or phone number.', '– When you contact us: the details you include in your message.', '– When you browse the Website: technical and usage data such as your device, browser, the pages you visit and how you arrived, collected through cookies and similar technologies.', 'Payments are handled by our checkout and payment providers. We do not see or store your full card details.']],
      ['3. How we use your information', ['– To process, ship and follow up on your orders.', '– To answer your questions and provide customer service.', '– To send newsletters and text messages, only with your consent. You can unsubscribe at any time.', '– To keep the Website working, secure and free of fraud.', '– To understand how the Website is used and improve it.', '– To meet our legal, tax and accounting obligations.']],
      ['4. Cookies', ['Necessary cookies keep the Website and your cart working and are always on. Functionality, experience, measurement and marketing cookies are only used with your consent, which you give or refuse in the cookie notice. You can change your choice at any time from the cookie notice’s settings.']],
      ['5. Sharing your information', ['We share personal data only with the service providers that help us run Motorella, and only as much as they need: our e-commerce and checkout platform, payment processors, shipping carriers, email and text message services, website hosting and analytics. They may only use it to provide their services to us.', 'We do not sell your personal information. We may disclose information when the law requires it or to protect our rights.']],
      ['6. Where your data is processed', ['Motorella is based in the United States, and our service providers may process data in the United States and other countries. When data leaves your country, we rely on our providers’ safeguards to protect it.']],
      ['7. How long we keep it', ['We keep order information for as long as needed to fulfil the order, handle returns and meet legal and accounting requirements. Newsletter and text message details are kept until you unsubscribe. Messages to customer service are kept while they are needed to resolve your request.']],
      ['8. Your rights', ['Depending on where you live, you may have the right to:', '– Access the personal data we hold about you.', '– Correct it or have it deleted.', '– Object to or restrict how we use it, or receive a copy to take elsewhere.', '– Withdraw your consent and opt out of marketing at any time.', 'California residents may ask what personal information we collect, use and disclose, and may ask us to delete or correct it. We will not treat you differently for using your rights.', 'To make a request, email ' + NW.mail + '. We may need to confirm your identity first.']],
      ['9. Children', ['The Website is not intended for children under 16, and we do not knowingly collect their personal data.']],
      ['10. Security', ['We use reasonable technical and organisational measures to protect your data. No method of sending or storing data online is completely secure.']],
      ['11. Changes to this policy', ['We may update this policy from time to time. The latest version is always on this page, with the date it was last updated.']],
      ['12. Contact', ['Motorella', 'Los Angeles, California', NW.mail]]
    ],
    updated: 'Last updated: December 2026'
  };
  DOCS[P.terms] = {
    title: 'Terms of Service',
    lead: 'Terms of Service – Motorella',
    intro: ['Welcome to the Motorella website (the “Website”), operated by Motorella (“Motorella”, “we”, “us”). By using the Website or placing an order, you agree to these Terms of Service. Please read them carefully. If you do not agree with them, please do not use the Website.'],
    parts: [
      ['1. About us', ['Motorella designs and sells clothing and objects, shipped from Los Angeles, California. You can reach us at ' + NW.mail + '.']],
      ['2. Using the Website', ['To use the Website you must be at least 18 years old or the age of majority where you live, or have the permission of a parent or guardian. You agree to give accurate information and not to misuse the Website, interfere with how it works or use it for anything unlawful.']],
      ['3. Products', ['We show our products and their colours as accurately as we can, but screens differ and the colour you see may not be exact. Measurements are given as a guide. Products are available while stock lasts, and we may change or discontinue any product at any time.', 'Items marked made to order are produced after you order them. Their estimated delivery date is listed in the product description.']],
      ['4. Orders', ['Placing an order is an offer to buy. You will receive an email confirming that we have received your order; the sale is accepted when your order ships. We may refuse or cancel an order, for example when an item is unavailable, a price was shown in error or we suspect fraud. If we cancel an order you have paid for, we refund you in full.']],
      ['5. Prices and payment', ['Prices are shown in US dollars. Shipping and any taxes are calculated at checkout. Payment is taken at checkout through our checkout and payment providers. We may change prices at any time; the price that applies is the one shown when you place your order.']],
      ['6. Shipping, returns and exchanges', ['Shipping, returns and exchanges are covered by our Shipping and Return Policy, which forms part of these Terms.']],
      ['7. Intellectual property', ['Everything on the Website, including designs, photographs, films, graphics, text, the MOTORELLA and NULLWRK names and logos and the Website itself, belongs to Motorella or its licensors. You may not copy, reproduce, distribute or use any of it for commercial purposes without our written permission.']],
      ['8. Disclaimer', ['The Website is provided “as is”. We do our best to keep it accurate and available, but we do not promise that it will always be free of errors or interruptions.']],
      ['9. Limitation of liability', ['To the extent the law allows, Motorella is not liable for indirect or consequential losses arising from your use of the Website or our products, and our total liability for any order is limited to the amount you paid for it. Nothing in these Terms limits rights you have by law that cannot be limited.']],
      ['10. Governing law', ['These Terms are governed by the laws of the State of California and of the United States. Any dispute will be handled by the courts of Los Angeles County, California, unless the law where you live says otherwise.']],
      ['11. Changes to these Terms', ['We may update these Terms from time to time. The version on this page when you place an order applies to that order.']],
      ['12. Contact', ['Questions about these Terms can be sent to ' + NW.mail + '.']]
    ],
    updated: 'Last updated: December 2026'
  };
  DOCS[P.returns] = {
    title: 'Shipping & Return Policy',
    lead: 'Shipping and Return Policy – Motorella',
    parts: [
      ['#Shipping'],
      ['Where do orders ship from?', ['All orders are shipped from Los Angeles, California.']],
      ['When will my order be shipped?', ['Orders are typically shipped within 1–2 business days, but may take longer due to unforeseen circumstances. You will receive an order confirmation email once your order has been placed, and further emails, with your tracking, once it has shipped.']],
      ['When will my order arrive?', ['International orders usually take around 15 days to arrive once shipped. If a priority shipping option is selected at checkout, your order may arrive in 6 days or less.']],
      ['Shipping charges', ['Shipping costs are calculated at checkout, based on your address and the shipping option you choose.']],
      ['Customs and duties', ['All international orders are shipped Delivered Duties Unpaid (DDU). This means that you, the customer, are responsible for paying your country’s import duties and taxes at the time of delivery.']],
      ['Made to order and pre-order items', ['If an item is marked made to order in its description, it will ship once stock becomes available. Made to order items usually take 4 weeks, and the estimated delivery date is listed in the product description. Pre-order shipping dates are subject to delays. Made to order products are not eligible for cancellation or refunds.']],
      ['Lost, misplaced or stolen packages', ['Motorella is not liable for misplaced, lost or stolen packages. If the address provided at checkout matches the address we shipped your order to, and your tracking shows the order as delivered, we are not held responsible. Evidence must be recorded. Please contact ' + NW.mail + ' and we will do our best to assist you.']],
      ['#Returns'],
      ['Can I return my order?', ['Orders can be returned for free within 7 days of being delivered, for store credit or an exchange.']],
      ['Return conditions', ['All returned items must be new and unworn, with their tags still attached. Items received in any other condition will be sent back at your expense, unless otherwise agreed.', 'Made to order items are final sale.']],
      ['How to return or exchange', ['Email ' + NW.mail + ' with your order number, your name and the item or items you would like to return or exchange. We will reply with instructions for sending your return.']],
      ['Contact', ['For all shipping and return inquiries, email ' + NW.mail + '.', 'By placing an order with Motorella, you agree to our Terms of Service and this Shipping and Return Policy.']]
    ],
    updated: 'Last updated: December 2026'
  };
  DOCS[P.about] = {
    title: 'About',
    about: [
      ['MOTORELLA', ' was established by ', 'NULLWRK', ' as a clothing company operating under a strict framework of supervision and corporate identity. This framework governs every stage of the company’s work, from design and production to presentation.'],
      ['Each collection is developed from what people already know of their own lives: the uniforms, objects and routines of the working day. ', 'MOTORELLA', ' reproduces these references with precision, so that its products are familiar from the moment they are seen.'],
      ['NULLWRK', ' directs all ', 'MOTORELLA', ' activity, including product design, campaigns, objects and digital platforms. Collections are issued in numbered series and recorded in the company archive.']
    ]
  };
  var NAMES = ['MOTORELLA', 'NULLWRK'];

  // the Nullwrk photo: this page's own, else the About page's, else the stand-in. The About page is checked again on
  // every page load (the last answer shows straight away meanwhile), so a new photo chosen in Webflow shows as soon
  // as the site is published and the page reloaded.
  function nullPhoto(cb) {
    function ok(u) { return u && !/\/placeholder[^\/]*\.(svg|png)/i.test(u); }
    var im = document.querySelector('.m2x .m2n-photo img,img.nullwrk-photo,.nullwrk-photo img');
    var u = im && (im.getAttribute('src') || '');
    if (ok(u)) return cb(im.getAttribute('src'));
    var k = 'm2_nullwrk_photo', c = null;
    try { c = sessionStorage.getItem(k); } catch (e) {}
    if (c !== null) cb(c || NW.photo);
    if (path === P.about || !window.fetch) { if (c === null) cb(NW.photo); return; }
    fetch(P.about, { credentials: 'same-origin', cache: 'no-cache' }).then(function (r) { return r.ok ? r.text() : null; }).then(function (h) {
      if (h === null) throw new Error('about');
      var d = new DOMParser().parseFromString(h, 'text/html');
      var i2 = d.querySelector('.m2n-photo img,img.nullwrk-photo,.nullwrk-photo img');
      var s = i2 && i2.getAttribute('src');
      s = ok(s) ? new URL(s, location.href).href : '';
      try { sessionStorage.setItem(k, s); } catch (e) {}
      if (c === null || s !== c) cb(s || NW.photo);
    }).catch(function () { if (c === null) cb(NW.photo); });
  }

  // the photo spans the words exactly: its top on the top of the capitals of "Team", its foot on the line the
  // letters of "All rights reserved" stand on, whatever size a phone draws the words at
  function fitPhoto(tail, tt, fig) {
    var ps = tt.querySelectorAll('p');
    if (!ps.length || !fig) return;
    var firstText = ps[0] && ps[0].firstChild;
    var mark = ps[ps.length - 1].querySelector('.m2n-base') || el('span', 'm2n-base', ps[ps.length - 1]);
    function fit() {
      if (!firstText || !tail.offsetParent) return;
      var fs = parseFloat(getComputedStyle(tt).fontSize) || 9.5;
      var rg = document.createRange();
      rg.selectNodeContents(firstText);
      var r1 = rg.getBoundingClientRect(), tr = tail.getBoundingClientRect(), mr = mark.getBoundingClientRect();
      if (!r1.height || !tr.height) return;
      // (the text's box runs from the top of its tallest letters; capitals stand 0.19em lower in Arial)
      var top = r1.top + 0.19 * fs - tr.top, base = mr.bottom - tr.top, h = base - top;
      if (h < 30) return;
      fig.style.marginTop = top.toFixed(2) + 'px';
      fig.style.height = h.toFixed(2) + 'px';
      fig.style.width = (h * 0.8).toFixed(2) + 'px';
    }
    if ('ResizeObserver' in window) new ResizeObserver(fit).observe(tt);
    window.addEventListener('resize', fit);
    window.addEventListener('load', fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    setTimeout(fit, 0);
  }

  // the Nullwrk credits, laid out like a studio's colophon: the words, the passport photo beside their last lines
  function credits(parent) {
    var box = el('section', 'm2n', parent);
    box.setAttribute('aria-label', 'Nullwrk');
    var t = el('div', 'm2n-text', box);
    var p0 = el('p', '', t);
    el('b', '', p0, 'Nullwrk:');
    p0.appendChild(document.createTextNode(' the design and visual communication practice behind MOTORELLA. Nullwrk designs the collections, campaigns, objects, graphic systems and this website, building one world across clothing, print, film and digital space. Every piece is made to look like something you have already seen.'));
    function group(rows) {
      var p = el('p', '', t);
      rows.forEach(function (r, i) {
        if (i) p.appendChild(el('br'));
        if (typeof r === 'string') { p.appendChild(document.createTextNode(r)); return; }
        var a = el('a', '', p, r[0]);
        a.href = r[1];
        if (/^https?:/.test(r[1])) { a.target = '_blank'; a.rel = 'noopener'; }
      });
    }
    group(['Selected Work', ['Collection 01', P.c01c], ['Archive', P.archive]]);
    group(['Services', 'Art Direction', 'Fashion Design', 'Graphic Systems', 'Visual Identities', 'Visual Strategies', 'Web Design']);
    var tail = el('div', 'm2n-tail', t);
    var tt = el('div', 'm2n-tail-text', tail);
    var keep = t;
    t = tt;
    group(['Team', 'Nullwrk']);
    group([['E-mail', 'mailto:' + NW.mail], ['Instagram', NW.ig]]);
    group(['© ' + new Date().getFullYear() + ' Nullwrk', 'All rights reserved']);
    t = keep;
    var fig = el('figure', 'm2n-photo', tail);
    var im = el('img', '', fig);
    im.alt = 'Nullwrk';
    im.decoding = 'async';
    im.loading = 'lazy';
    im.onload = function () { im.classList.add('is-in'); };
    nullPhoto(function (u) { im.src = u; });
    fitPhoto(tail, tt, fig);
    return box;
  }

  // the footer's links
  function footLinks(parent) {
    var f = el('nav', 'm2f', parent);
    f.setAttribute('aria-label', 'Information');
    var l = el('div', 'm2f-links', f);
    [['Privacy Policy', P.privacy], ['Terms of Service', P.terms], ['Shipping and Return Policy', P.returns], ['Contact', 'contact'], ['About', P.about], ['Instagram', NW.brandIg]].forEach(function (x) {
      if (x[1] === 'contact') {
        btn('', l, x[0]).addEventListener('click', function (e) { e.stopPropagation(); info.open('contact'); });
        return;
      }
      var a = el('a', samePath(x[1]) ? 'is-here' : '', l, x[0]);
      a.href = x[1];
      if (/^https?:/.test(x[1])) { a.target = '_blank'; a.rel = 'noopener'; }
    });
    btn('', l, 'Preferences').setAttribute('data-consent', '');
    return f;
  }

  // the end of the product view: under the shop's own footer (newsletter), the links and wordmark, then the credits
  function productEnd() {
    var wrap = document.querySelector('.shop-wrapper');
    if (!wrap) return;
    var end = el('div', 'm2-end');
    footLinks(end);
    credits(end);
    function place() {
      var f = wrap.querySelector('.mtla-footer--shop');
      if (f && f.parentNode) { if (f.nextSibling !== end) f.parentNode.insertBefore(end, f.nextSibling); }
      else if (end.parentNode !== wrap) wrap.appendChild(end);
    }
    place();
    window.addEventListener('load', place);
    if ('MutationObserver' in window) {
      var mo = new MutationObserver(function () { if (wrap.querySelector('.mtla-footer--shop') && end.previousSibling !== wrap.querySelector('.mtla-footer--shop')) place(); });
      mo.observe(wrap, { childList: true });
      setTimeout(function () { mo.disconnect(); }, 15000);
    }
  }

  // the same footer on the other pages: the links, the credits, and the © row with the sign-up (the page's own
  // newsletter form, when it has one, is moved into the row by the site script). On one-screen pages it waits just
  // below the first screen.
  // (About and the policy pages take it without the links: the credits and the © row)
  function siteEnd(tall, noLinks) {
    var de = document.documentElement;
    de.classList.add('m2-xend');
    var wf = document.querySelector('.m2x');
    if (wf) { endWf(wf, tall); return; }
    var x = el('div', 'm2x' + (tall ? ' m2x-tall' : ''));
    var row = el('footer', 'mtla-footer mtla-footer--shop m2x-row', x);
    row.appendChild(document.createTextNode('© ' + new Date().getFullYear() + ', '));
    var a = el('a', '', row, 'motorella');
    a.href = P.home;
    var end = el('div', 'm2-end', x);
    if (!noLinks) footLinks(end);
    credits(end);
    var main = document.querySelector('main.mhome') || document.querySelector('.home-main');
    if (main && main.parentNode === document.body) document.body.insertBefore(x, main.nextSibling);
    else document.body.appendChild(x);
    if (tall) de.classList.add('m2-tall');
    if (tall && path === P.looks) de.classList.add('m2-tall-looks');
  }

  // the footer laid out in Webflow (the Site footer component, on each page): its words, links and photo are kept as
  // they are; this only gives it what the built one has (the row's lettering and place, the year, the page it is on
  // underlined, Contact opening the information window, the photo fitted to the words)
  function endWf(x, tall) {
    var de = document.documentElement;
    var yr = String(new Date().getFullYear());
    var row = x.querySelector('.m2x-row');
    if (row) row.classList.add('mtla-footer', 'mtla-footer--shop');
    [].forEach.call(x.querySelectorAll('.m2x-row,.m2n-text p'), function (p) {
      [].forEach.call(p.childNodes, function (n) { if (n.nodeType === 3 && /\u00a9\s*20\d\d/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/(\u00a9\s*)20\d\d/, '$1' + yr); });
    });
    [].forEach.call(x.querySelectorAll('.m2f-links a'), function (a) {
      var inf = a.getAttribute('data-info') || ((a.getAttribute('href') || '').match(/^#(shipping|contact|socials)$/) || [])[1];
      if (inf) {
        a.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); info.open(inf); });
        return;
      }
      if (/#preferences$/.test(a.getAttribute('href') || '') || a.hasAttribute('data-consent')) return;
      if (samePath(a.href)) a.classList.add('is-here');
    });
    var fig = x.querySelector('.m2n-photo'), im = fig && fig.querySelector('img');
    if (im) {
      var shown = function () { im.classList.add('is-in'); };
      if (im.complete && im.naturalWidth) shown(); else im.addEventListener('load', shown);
      im.addEventListener('error', function () { nullPhoto(function (u) { if (u && u !== im.src) im.src = u; }); });
    }
    var tail = x.querySelector('.m2n-tail'), tt = x.querySelector('.m2n-tail-text');
    if (tail && tt && fig) fitPhoto(tail, tt, fig);
    if (tall) {
      x.classList.add('m2x-tall');
      if (x.parentNode !== document.body) document.body.appendChild(x);
      de.classList.add('m2-tall');
      if (path === P.looks) de.classList.add('m2-tall-looks');
    }
  }

  // a policy page or About
  function docPage(d) {
    document.documentElement.classList.add('m2-doc');
    // the page's text laid out in Webflow (main.m2d with its own title and paragraphs): kept as it is
    if (document.querySelector('main.m2d')) { siteEnd(false, true); return; }
    var main = el('main', 'm2d' + (d.about ? ' m2d-about' : ''));
    el('h1', 'm2d-title', main, d.title);
    var src = document.querySelector('.page-text');
    var bodyEl = el('div', 'm2d-body', main);
    if (src && norm(src.textContent)) {
      bodyEl.innerHTML = src.innerHTML;
    } else if (d.about) {
      d.about.forEach(function (bits) {
        var p = el('p', '', bodyEl);
        bits.forEach(function (b) {
          if (NAMES.indexOf(b) >= 0) el('span', 'm2d-name', p, b);
          else p.appendChild(document.createTextNode(b));
        });
      });
    } else {
      if (d.lead) el('p', 'm2d-lead', bodyEl, d.lead);
      (d.intro || []).forEach(function (t) { el('p', '', bodyEl, t); });
      d.parts.forEach(function (s) {
        if (s[0].charAt(0) === '#') { el('h2', 'm2d-group', bodyEl, s[0].slice(1)); return; }
        el('h2', '', bodyEl, s[0]);
        var list = null;
        s[1].forEach(function (t) {
          if (t.indexOf('– ') === 0) {
            if (!list) list = el('ul', '', bodyEl);
            el('li', '', list, t.slice(2));
            return;
          }
          list = null;
          var p = el('p', '', bodyEl);
          // email addresses and the other policy's name become links
          var parts = t.split(/(info@motorella\.com|Shipping and Return Policy|Terms of Service)/);
          parts.forEach(function (x) {
            if (x === NW.mail) { var a = el('a', '', p, x); a.href = 'mailto:' + x; }
            else if (x === 'Shipping and Return Policy' && path !== P.returns) { var a2 = el('a', '', p, x); a2.href = P.returns; }
            else if (x === 'Terms of Service' && path !== P.terms) { var a3 = el('a', '', p, x); a3.href = P.terms; }
            else if (x) p.appendChild(document.createTextNode(x));
          });
        });
      });
      if (d.updated) el('p', 'm2d-date', bodyEl, d.updated);
    }
    var first = document.body.firstElementChild;
    document.body.insertBefore(main, first && first.classList && first.classList.contains('m2h') ? first.nextSibling : first);
    // (the Nullwrk portfolio and the © row with the sign-up end About and each policy page alike)
    siteEnd(false, true);
  }

  // ------------------------------------------------------------------------------------------------ the home page
  // The page itself is laid out in Webflow (main.home-main): the hero photo, the campaign photo with its credits, the
  // product rows and the full-width photos are all ordinary Webflow elements and classes, so the Designer shows it as
  // it is. This only adds the motion:
  // - the hero: a small ENTER tag follows the pointer; a click anywhere on the photo goes to the shop (its own link)
  // - the product rows: drag or swipe sideways (the words at the start of a row slide away with it and come back when
  //   it is swiped back), the arrows step through them, and over a product its name and "Shop now" follow the pointer
  var LGAP = 0;
  var HOME_CSS = [
    'html.m2-home2,html.m2-home2 body{background:#fff!important;background-image:none!important}',
    '@supports (height:100svh){html.m2-home2 .home-hero,html.m2-home2 .home-campaign{height:100svh}}',
    'html.m2-home2 .home-hero{-webkit-tap-highlight-color:transparent}',
    // the products
    'html.m2-home2 .home-shop-row{overflow-x:auto!important;scroll-snap-type:none!important;scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain}',
    'html.m2-home2 .home-shop-row::-webkit-scrollbar{display:none}',
    'html.m2-home2 .home-shop-row > *{scroll-snap-align:none!important}',
    // (no names sitting on the products: with a mouse they follow the pointer, on a phone they are not shown)
    'html.m2-home2 .home-card-info{display:none!important}',
    'html.m2-home2 .home-card img{-webkit-user-drag:none;user-select:none}',
    '@media (hover:hover) and (pointer:fine){html.m2-home2 .home-shop-row{cursor:grab}}',
    'html.m2-home2 .home-shop-row.is-drag{cursor:grabbing}',
    'html.m2-home2 .home-shop-row.is-drag .home-card{pointer-events:none}',
    '.home-shop-next,.m2h-prev{user-select:none;-webkit-user-select:none;transition:opacity .25s ease;z-index:2}',
    '.m2h-prev{position:absolute;left:18px;top:50%;font:400 18px/18px ' + F + ';color:#1d1d1f;cursor:pointer;opacity:0;pointer-events:none}',
    '.m2h-prev.is-on{opacity:1;pointer-events:auto}',
    '@media (max-width:767px){.m2h-prev{display:none}}',
    // the name over a product, following the pointer
    '.m2h-label{position:fixed;left:0;top:0;z-index:1200;pointer-events:none;text-align:center;white-space:nowrap;opacity:0;transition:opacity .18s ease;font-family:' + F + '}',
    '.m2h-label.is-on{opacity:1}',
    '@keyframes m2h-run{from{transform:translateX(0)}to{transform:translateX(var(--m2-run,-50%))}}',
    '.home-tiles-grid > *{transition:background-color .45s ease}',
    '.home-tiles-grid > .is-dim,.home-tiles-grid > .is-hover{background-color:rgba(0,0,0,.07)}',
    // (a tile over the photo gets a soft white veil instead, and opens the collection)
    '.home-tiles-grid > .m2-ph{transition:background-color .45s ease,-webkit-backdrop-filter .45s ease,backdrop-filter .45s ease}',
    '.home-tiles-grid > .m2-ph.is-dim,.home-tiles-grid > .m2-ph.is-hover{background-color:rgba(255,255,255,.58);-webkit-backdrop-filter:blur(1.5px) saturate(.85);backdrop-filter:blur(1.5px) saturate(.85)}',
    '.home-tiles-grid > .m2-ph{cursor:pointer}',
    '.m2h-label b,.m2h-label span{transition:color .2s ease}',
    '.m2h-label.is-light b{color:#fff}.m2h-label.is-light span{color:rgba(255,255,255,.82)}',
    '.m2h-label b .m2-so{display:inline;font:inherit;font-weight:400;color:#55555a}.m2h-label.is-light b .m2-so{color:rgba(255,255,255,.82)}',
    // (the name above the pointer's tip, "Shop now" below it, the tip in the middle of the gap)
    '.m2h-label b{display:block;margin-bottom:' + LGAP + 'px;font:700 12px/15px ' + F + ';color:#1d1d1f}',
    '.m2h-label span{display:block;font:400 12px/15px ' + F + ';color:#55555a}'
  ].join('');

  function homePage(main) {
    var de = document.documentElement;
    de.classList.add('m2-home2');
    var st = el('style');
    st.textContent = HOME_CSS;
    document.head.appendChild(st);
    var fine = window.matchMedia && matchMedia('(hover:hover) and (pointer:fine)').matches;
    // the header's words: white over the photos, black over white (each can be changed in Webflow with the custom
    // attribute data-mh-theme = dark / light on the section)
    [].forEach.call(main.querySelectorAll('section,.home-hero,.home-campaign,.home-full'), function (s) {
      if (!s.hasAttribute('data-mh-theme')) s.setAttribute('data-mh-theme', s.matches('.home-hero,.home-campaign,.home-full') ? 'dark' : 'light');
    });
    [].forEach.call(document.querySelectorAll('.home-marquee'), function (n) { if (!n.hasAttribute('data-mh-theme')) n.setAttribute('data-mh-theme', 'dark'); });
    // a link to a place on the page (the credits' Nullwrk, to the Nullwrk part of the footer) glides there
    main.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a) return;
      var t = document.getElementById(a.getAttribute('href').slice(1));
      if (!t) return;
      e.preventDefault();
      t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    });

    // over a product: its name and "Shop now" (the card's own words, as set in Webflow) follow the pointer
    var label = el('div', 'm2h-label', document.body);
    label.setAttribute('aria-hidden', 'true');
    var lName = el('b', '', label), lShop = el('span', '', label);
    var lOn = null;
    function labelOff() { lOn = null; label.classList.remove('is-on'); }
    if (fine) {
      document.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse') return;
        var card = e.target && e.target.closest && e.target.closest('.home-card');
        var row = card && card.closest('.home-shop-row');
        if (!card || (row && row.classList.contains('is-drag'))) { if (lOn) labelOff(); return; }
        if (lOn !== card) {
          lOn = card;
          var n = card.querySelector('.home-card-name'), s = card.querySelector('.home-card-shop');
          titled(lName, n ? norm(n.textContent) : norm(card.getAttribute('aria-label') || ''), !!card.__m2gone);
          lShop.textContent = card.__m2gone ? 'NOTIFY ME' : s ? norm(s.textContent) : 'Shop now';
          lShop.style.display = lShop.textContent ? '' : 'none';
          label.classList.add('is-on');
        }
        var lx = Math.round(e.clientX - label.offsetWidth / 2), ly = Math.round(e.clientY - lName.offsetHeight - LGAP / 2);
        label.style.transform = 'translate(' + lx + 'px,' + ly + 'px)';
        tone(card, lx, ly, label.offsetWidth, label.offsetHeight);
      }, { passive: true });
      document.addEventListener('pointerleave', labelOff);
    }
    window.addEventListener('scroll', labelOff, { passive: true });
    // (which of them are sold out comes from the shop's own cards, asked for once the row is near; with a mouse, a click
    // on one that is opens the sign-up)
    var askRow = main.querySelector('.home-shop-row');
    function ask() {
      catalog().then(function (ps) {
        [].forEach.call(main.querySelectorAll('.home-card'), function (c) {
          var m = /[?&]product=([^&#]+)/.exec(c.getAttribute('href') || '');
          var slug = m ? decodeURIComponent(m[1]) : '';
          var p = ps.filter(function (x) { return x.slug === slug; })[0];
          c.__m2gone = p && p.soldOut ? p : null;
        });
        lOn = null;
      }).catch(function () {});
    }
    if (askRow) {
      if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (es) { if (es.some(function (x) { return x.isIntersecting; })) { io.disconnect(); ask(); } }, { rootMargin: '900px 0px' });
        io.observe(askRow);
      } else ask();
    }
    var homePtr = '';
    window.addEventListener('pointerdown', function (e) { homePtr = e.pointerType || ''; }, true);
    main.addEventListener('click', function (e) {
      var c = e.target.closest && e.target.closest('.home-card');
      if (!c || !c.__m2gone || e.defaultPrevented || homePtr === 'touch' || e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      labelOff();
      notify.open(c.__m2gone);
    });

    // light words over a dark part of the photo, dark words over a light part: the photo is read (small) once, and the
    // brightness under the words decides; (if it can't be read, a product named black gets light words)
    var shots = {};
    function shotOf(img) {
      var u = img.currentSrc || img.src;
      if (!u || shots[u]) return shots[u];
      shots[u] = { ready: false };
      fetch(u, { mode: 'cors' }).then(function (r) { return r.blob(); }).then(function (b) { return createImageBitmap(b); }).then(function (bm) {
        var w = 96, h = Math.max(1, Math.round(bm.height * w / bm.width));
        var cv = document.createElement('canvas');
        cv.width = w; cv.height = h;
        var cx = cv.getContext('2d');
        cx.fillStyle = '#fff';
        cx.fillRect(0, 0, w, h);
        cx.drawImage(bm, 0, 0, w, h);
        shots[u] = { ready: true, w: w, h: h, px: cx.getImageData(0, 0, w, h).data };
      }).catch(function () { shots[u] = { ready: false, failed: true }; });
      return shots[u];
    }
    function tone(card, x, y, w, h) {
      var img = card.querySelector('img'), light = false;
      var sh = img && shotOf(img);
      if (sh && sh.ready) {
        var r = img.getBoundingClientRect();
        var x0 = Math.max(0, Math.floor((x - r.left) / r.width * sh.w)), x1 = Math.min(sh.w - 1, Math.ceil((x + w - r.left) / r.width * sh.w));
        var y0 = Math.max(0, Math.floor((y - r.top) / r.height * sh.h)), y1 = Math.min(sh.h - 1, Math.ceil((y + h - r.top) / r.height * sh.h));
        var sum = 0, n = 0;
        for (var yy = y0; yy <= y1; yy++) for (var xx = x0; xx <= x1; xx++) {
          var i = (yy * sh.w + xx) * 4;
          sum += 0.2126 * sh.px[i] + 0.7152 * sh.px[i + 1] + 0.0722 * sh.px[i + 2];
          n++;
        }
        light = n > 0 && sum / n < 140;
      } else light = /black|dark/i.test(card.getAttribute('href') || '');
      label.classList.toggle('is-light', light);
    }

    // the blue stripe under the last photo: its words (as written in Webflow) run right to left without end
    [].forEach.call(document.querySelectorAll('.home-marquee'), function (m) {
      var word = m.querySelector('.home-marquee-text');
      if (!word || m.__m2) return;
      m.__m2 = true;
      var track = el('div', 'm2h-track');
      track.style.cssText = 'display:inline-flex;white-space:nowrap;will-change:transform';
      m.insertBefore(track, word);
      track.appendChild(word);
      function fill() {
        while (track.children.length > 1) track.removeChild(track.lastChild);
        var w = word.getBoundingClientRect().width || 120, need = Math.ceil(m.clientWidth / w) + 1;
        for (var i = 1; i < need; i++) track.appendChild(word.cloneNode(true));
        var n = track.children.length;
        for (var j = 0; j < n; j++) track.appendChild(track.children[j].cloneNode(true));
        var dist = w * n;
        track.style.setProperty('--m2-run', -dist + 'px');
        track.style.animation = reduce ? 'none' : 'm2h-run ' + Math.max(6, dist / 45).toFixed(1) + 's linear infinite';
      }
      fill();
      window.addEventListener('resize', fill);
    });

    // the tiles: random ones dim to a light grey and come back
    [].forEach.call(document.querySelectorAll('.home-tiles-grid'), function (g) {
      var tiles = [].filter.call(g.children, function (c) { return c.tagName !== 'IMG' && !c.querySelector('img'); });
      if (!tiles.length) return;
      var photo = g.querySelector('img');
      // which tiles sit over the photo (by where they are, so tiles can be moved in Webflow)
      function sort() {
        var pr = photo && photo.getBoundingClientRect();
        tiles.forEach(function (t) {
          var r = t.getBoundingClientRect(), over = false;
          if (pr && pr.width) {
            var w = Math.min(r.right, pr.right) - Math.max(r.left, pr.left), h = Math.min(r.bottom, pr.bottom) - Math.max(r.top, pr.top);
            over = w > 4 && h > 4;
          }
          t.classList.toggle('m2-ph', over);
        });
      }
      sort();
      window.addEventListener('resize', sort);
      if (photo && !photo.complete) photo.addEventListener('load', sort);
      // the pointer veils the tile it is over (on its own, apart from the random ones); a tile over the photo opens
      // the collection (the address in the grid's data-href attribute in Webflow, else Collection 01)
      var to = g.getAttribute('data-href') || P.c01c;
      tiles.forEach(function (t) {
        // (under the pointer it veils and clears quickly; the random ones keep their slow fade)
        var back = 0;
        t.addEventListener('pointerenter', function (e) {
          if (e.pointerType !== 'mouse') return;
          clearTimeout(back);
          t.style.transitionDuration = '.28s';
          t.classList.add('is-hover');
        });
        t.addEventListener('pointerleave', function () {
          t.style.transitionDuration = '.28s';
          t.classList.remove('is-hover');
          clearTimeout(back);
          back = setTimeout(function () { t.style.transitionDuration = ''; }, 330);
        });
        t.addEventListener('click', function () { if (t.classList.contains('m2-ph')) goTo(to); });
      });
      if (reduce) return;
      var on = true;
      if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { on = es[0].isIntersecting; }).observe(g);
      setInterval(function () {
        if (!on || document.hidden || g.classList.contains('is-office')) return;
        // (never more than two dimmed at once, so it stays calm)
        if (tiles.filter(function (t) { return t.classList.contains('is-dim'); }).length >= 2) return;
        var free = tiles.filter(function (t) { return !t.classList.contains('is-dim') && !t.classList.contains('is-hover'); });
        var t = free[Math.floor(Math.random() * free.length)];
        if (!t) return;
        t.classList.add('is-dim');
        setTimeout(function () { t.classList.remove('is-dim'); }, 900 + Math.random() * 500);
      }, 650);
    });

    // the office that stands up out of the tiles: its own file, fetched when the tiles come near. Until it is there, or
    // on a computer that cannot draw it, the tiles stay just as they are
    (function () {
      var g = document.querySelector('.home-tiles-grid');
      if (!g || g.getAttribute('data-office') === 'off') return;
      function load() {
        if (load.done || !XP.tiles) return;
        load.done = true;
        var s = document.createElement('script');
        s.src = ASSETS + 'motorella-office.min.js';
        s.async = true;
        document.head.appendChild(s);
      }
      // (switched off in Preferences, the tiles are what they were: dimming one by one, milky over the photo)
      window.MotorellaTiles = function () { return XP.tiles; };
      xpWhen('tiles', function (chosen) {
        if (window.MotorellaOffice && window.MotorellaOffice.show) window.MotorellaOffice.show(XP.tiles);
        else if (chosen && XP.tiles && load.near) load();
      });
      if (!('IntersectionObserver' in window)) { load.near = true; load(); return; }
      var io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); load.near = true; load(); } }, { rootMargin: '1400px 0px' });
      io.observe(g);
    })();

    // the product rows
    [].forEach.call(main.querySelectorAll('.home-shop'), function (sec) {
      var row = sec.querySelector('.home-shop-row');
      if (row) homeRow(row, sec, labelOff);
      if (row) near(row, function () {
        dressed(function (R) {
          return R.mount({
            view: row, host: sec, over: [40, 48],
            pics: [].map.call(row.querySelectorAll('.home-card'), function (c) { return { img: c.querySelector('img'), box: c, name: c.getAttribute('href') || '' }; }).filter(function (p) { return p.img; })
          });
        });
      });
    });
  }

  // the clothes in a row swing as it moves (motorella-rail.js, its own file, fetched when a row comes near). It draws them
  // over their pictures; the row, its links and its names stay as they are, and so do the pictures if it can't be used
  var clothQ = null;
  function cloth(then) {
    if (reduce) return;
    if (window.MotorellaRail) { then(window.MotorellaRail); return; }
    if (clothQ) { clothQ.push(then); return; }
    clothQ = [then];
    var s = document.createElement('script');
    s.src = ASSETS + 'motorella-rail.min.js';
    s.async = true;
    s.onload = function () { var q = clothQ; clothQ = null; if (window.MotorellaRail) q.forEach(function (f) { f(window.MotorellaRail); }); };
    document.head.appendChild(s);
  }
  // (a row that can move: it does while Moving clothes is on in Preferences, and is plain pictures while it is not)
  var wear = [];
  function dressed(make) {
    var o = {
      r: null, dead: false,
      on: function () { if (!o.r && !o.dead) cloth(function (R) { if (wears() && !o.r && !o.dead) o.r = make(R) || null; }); },
      off: function () { if (o.r) { o.r.kill(); o.r = null; } },
      kill: function () { o.dead = true; o.off(); var i = wear.indexOf(o); if (i >= 0) wear.splice(i, 1); }
    };
    if (!wear.on) {
      wear.on = true;
      var all = function () { wear.forEach(function (q) { if (wears()) q.on(); else q.off(); }); }, was = phone();
      xpOn.push({ k: ['clothes'], f: all });
      window.addEventListener('resize', function () { if (phone() !== was) { was = !was; all(); if (xpUi) xpUi(); } });
    }
    wear.push(o);
    if (wears()) o.on();
    return o;
  }
  function near(n, then) {
    if (!('IntersectionObserver' in window)) { then(); return; }
    var io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); then(); } }, { rootMargin: '900px 0px' });
    io.observe(n);
  }

  // the other products under a product: the row goes round without an end, drifts slowly on its own until a pointer or a
  // finger is on it, and can be dragged with a mouse as the home page's row can. make(x) puts one product in the track
  function othersRow(host, view, track, items, make, still) {
    var els = [], n = items.length, w = 0, dead = false, dress = null, seen = false, raf = 0, last = 0;
    var hold = false, touch = 0, pos = view.scrollLeft = 0, down = null, moved = false, v = 0, lx = 0, lt = 0;
    var ac = 'AbortController' in window ? new AbortController() : null;
    function on(t, k, f, o) { o = o || {}; if (ac) o.signal = ac.signal; t.addEventListener(k, f, o); }
    function add(copy) {
      items.forEach(function (x) {
        var e = make(x);
        if (copy) { e.setAttribute('aria-hidden', 'true'); e.tabIndex = -1; }
        els.push(e);
      });
    }
    function clothe() {
      if (dress) dress.kill();
      dress = dressed(function (R) {
        if (dead || !track.isConnected) return null;
        return R.mount({
          view: view, host: host, over: [18, 0], zoom: true,
          at: function () { return Math.abs(pos - view.scrollLeft) < 1.5 ? pos : view.scrollLeft; },
          loop: function () { return w; },
          pics: els.map(function (e, i) { return { img: e.querySelector('img'), box: e, name: e.textContent, like: i % n }; }).filter(function (p) { return p.img; })
        });
      });
    }
    // (enough of them, one after the other, to go round on any width of screen)
    function fill() {
      if (dead || !view.clientWidth) return;
      var c = els.length;
      if (!reduce && n > 3) {
        if (c === n) add(true);
        w = els[n].offsetLeft - els[0].offsetLeft;
        while (w > 0 && (els.length / n - 1) * w < view.clientWidth + 60) add(true);
      }
      if (seen && els.length !== c) clothe();
    }
    add(false);
    fill();
    near(host, function () { seen = true; clothe(); });
    if ('ResizeObserver' in window) { var ro = new ResizeObserver(fill); ro.observe(view); } else on(window, 'resize', fill);
    on(view, 'pointerenter', function (e) { if (e.pointerType === 'mouse') hold = true; });
    on(view, 'pointerleave', function () { if (!down) hold = false; });
    on(view, 'touchstart', function () { touch = 1e15; v = 0; }, { passive: true });
    on(view, 'touchend', function () { touch = performance.now() + 1600; }, { passive: true });
    on(view, 'touchcancel', function () { touch = performance.now() + 1600; }, { passive: true });
    on(view, 'pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button) return;
      down = { x: e.clientX, s: view.scrollLeft };
      moved = false; v = 0; lx = e.clientX; lt = performance.now();
    });
    on(window, 'pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - down.x;
      if (!moved && Math.abs(dx) > 6) { moved = true; view.classList.add('is-drag'); }
      if (!moved) return;
      var s = down.s - dx;
      if (w > 0) { if (s >= w) { down.s -= w; s -= w; } else if (s < 0) { down.s += w; s += w; } }
      pos = view.scrollLeft = s;
      var now = performance.now(), dt = Math.max(1, now - lt);
      v = 0.8 * ((lx - e.clientX) / dt) + 0.2 * v;
      lx = e.clientX; lt = now;
    });
    on(window, 'pointerup', function (e) {
      if (!down) return;
      down = null;
      view.classList.remove('is-drag');
      if (!moved || performance.now() - lt > 90) v = 0;
      var r = view.getBoundingClientRect();
      hold = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    });
    on(view, 'click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, { capture: true });
    on(view, 'dragstart', function (e) { e.preventDefault(); });
    (function step(t) {
      if (dead) return;
      raf = requestAnimationFrame(step);
      var dt = last ? Math.min(64, t - last) : 16;
      last = t;
      if (!view.clientWidth) return;
      var s = view.scrollLeft, max = view.scrollWidth - view.clientWidth, by = 0;
      if (Math.abs(pos - s) > 1.5) pos = s;
      if (down && moved) return;
      if (Math.abs(v) > 0.02) { by = v * dt; v *= Math.pow(0.95, dt / 16); }
      else { v = 0; if (!hold && t > touch && !reduce && max > 0 && !still()) by = dt * 0.03; }
      if (!by) return;
      pos += by;
      if (w > 0) { if (pos >= w) pos -= w; else if (pos < 0) pos += w; } else pos = Math.max(0, Math.min(max, pos));
      view.scrollLeft = pos;
    })(0);
    return { kill: function () { if (dead) return; dead = true; cancelAnimationFrame(raf); if (ac) ac.abort(); if (ro) ro.disconnect(); if (dress) dress.kill(); dress = null; } };
  }

  // a product row: drag with a mouse (a swipe or a trackpad already scrolls it), the arrows step two cards at a time;
  // nothing locks into place: a drag carries on a little with the speed it was let go at and stops wherever it stops
  function homeRow(row, sec, quiet) {
    var next = sec.querySelector('.home-shop-next');
    var prev = el('div', 'm2h-prev', sec, '‹');
    prev.setAttribute('role', 'button');
    prev.setAttribute('aria-label', 'Previous');
    if (next) { next.setAttribute('role', 'button'); next.setAttribute('aria-label', 'Next'); }
    function cardW() { var c = row.querySelector('.home-card'); return c ? c.getBoundingClientRect().width : 240; }
    function max() { return row.scrollWidth - row.clientWidth; }
    function place() { prev.classList.toggle('is-on', row.scrollLeft > 4); }
    function go(d) {
      var to = row.scrollLeft + d * cardW() * 2;
      if (d > 0 && row.scrollLeft >= max() - 4) to = 0;
      row.scrollTo({ left: Math.max(0, Math.min(max(), to)), behavior: reduce ? 'auto' : 'smooth' });
    }
    if (next) next.addEventListener('click', function () { go(1); });
    prev.addEventListener('click', function () { go(-1); });
    row.addEventListener('scroll', function () { place(); quiet(); }, { passive: true });
    window.addEventListener('resize', place);
    row.scrollLeft = 0;
    place();
    var down = null, moved = false, glide = 0, v = 0, lastX = 0, lastT = 0;
    row.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button) return;
      cancelAnimationFrame(glide);
      down = { x: e.clientX, s: row.scrollLeft };
      moved = false;
      v = 0; lastX = e.clientX; lastT = performance.now();
    });
    window.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - down.x;
      if (!moved && Math.abs(dx) > 6) { moved = true; row.classList.add('is-drag'); quiet(); }
      if (moved) {
        row.scrollLeft = down.s - dx;
        var now = performance.now(), dt = Math.max(1, now - lastT);
        v = 0.8 * ((lastX - e.clientX) / dt) + 0.2 * v;
        lastX = e.clientX; lastT = now;
      }
    });
    window.addEventListener('pointerup', function () {
      if (!down) return;
      down = null;
      if (!moved) return;
      row.classList.remove('is-drag');
      if (reduce || performance.now() - lastT > 90) return;
      var t0 = performance.now();
      (function step(t) {
        var dt = Math.min(32, t - t0); t0 = t;
        v *= Math.pow(0.95, dt / 16);
        if (Math.abs(v) < 0.02) return;
        var before = row.scrollLeft;
        row.scrollLeft += v * dt;
        if (row.scrollLeft === before) return;
        glide = requestAnimationFrame(step);
      })(t0);
    });
    row.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    row.addEventListener('dragstart', function (e) { e.preventDefault(); });
  }

  // ------------------------------------------------------------------------------------------------ the experience
  // What a visitor can choose under Preferences > Expand. Kept in the browser (only what differs from the defaults), so
  // a default changed here later still reaches everyone who left it alone. What is not used is not even fetched: the
  // seal, the tape, the lining and the side label are in a file of their own, motorella-extras.js.
  var XP_KEY = 'motorella_experience_v1';
  var XP_DEF = { mark: 'powered', color: 'black', box: 'none', photos: 'white', place: 'beside', label: 'grey', tiles: true, clothes: true, turn: true, doors: false, doorColor: 'steel', lining: false, liningColor: 'blue', seal: false, sealColor: 'white', tape: false };
  var XP_SIMPLE = { mark: 'off', tiles: false, clothes: false, turn: false, doors: false, lining: false, seal: false, tape: false };
  var XP_LIST = {
    mark: [['off', 'Off'], ['powered', 'Powered by Nullwrk'], ['label', 'Side label']],
    color: [['black', 'Off-black', '#1b1c1f'], ['grey', 'Grey', '#a4a5a9'], ['blue', 'Blue', '#1c3eec'], ['glass', 'Glass', 'linear-gradient(135deg,#fff,#c9ccd4)']],
    box: [['none', 'None'], ['glass', 'Glass', 'linear-gradient(135deg,#fff,#c9ccd4)'], ['grey', 'Grey', '#c9cacd'], ['black', 'Off-black', '#1b1c1f'], ['blue', 'Blue', '#1c3eec']],
    photos: [['white', 'White'], ['same', 'Same colour']],
    place: [['beneath', 'Beneath'], ['beside', 'Beside'], ['edge', 'Along the edge']],
    label: [['grey', 'Grey', '#c6c6c9'], ['white', 'White', '#f2f2f0'], ['black', 'Black', '#222326'], ['blue', 'Blue', '#1c3eec']],
    doorColor: [['steel', 'Steel', '#d5d6d9'], ['frosted', 'Frosted', 'linear-gradient(135deg,#fff,#dfe3ea)'], ['blue', 'Blue', '#1c3eec']],
    liningColor: [['blue', 'Blue', '#1c3eec'], ['grey', 'Grey', '#b3b4b7'], ['black', 'Black', '#222326']],
    sealColor: [['white', 'White', '#f6f6f4'], ['blue', 'Blue', '#1c3eec'], ['frosted', 'Frosted', 'linear-gradient(135deg,#fff,#dfe3ea)']]
  };
  var XP = {}, xpOn = [], xpUi = null;
  function xpRead() {
    var s = store(XP_KEY) || {};
    Object.keys(XP_DEF).forEach(function (k) {
      var ok = XP_LIST[k] ? XP_LIST[k].some(function (o) { return o[0] === s[k]; }) : typeof s[k] === 'boolean';
      XP[k] = ok ? s[k] : XP_DEF[k];
    });
  }
  function xpWhen(keys, f) { xpOn.push({ k: keys.split(' '), f: f }); f(false); }
  function xpSet(p) {
    var ch = Object.keys(p).filter(function (k) { return XP[k] !== p[k]; });
    if (ch.length) {
      ch.forEach(function (k) { XP[k] = p[k]; });
      var d = {};
      Object.keys(XP_DEF).forEach(function (k) { if (XP[k] !== XP_DEF[k]) d[k] = XP[k]; });
      store(XP_KEY, d);
      xpOn.forEach(function (o) { if (o.k.some(function (k) { return ch.indexOf(k) >= 0; })) try { o.f(true); } catch (e) {} });
    }
    if (xpUi) xpUi();
  }
  // (a phone: too small and too slow for clothes that move. There they are pictures, and Preferences does not offer them)
  function phone() { return narrow() || (window.matchMedia && matchMedia('(hover: none) and (pointer: coarse)').matches && Math.min(screen.width, screen.height) < 768); }
  function wears() { return XP.clothes && !phone(); }
  function xpIs(o) { return Object.keys(o).every(function (k) { return XP[k] === o[k]; }); }
  var extrasQ = null;
  function extras(then) {
    if (window.MotorellaExtras) { then(window.MotorellaExtras); return; }
    if (extrasQ) { extrasQ.push(then); return; }
    extrasQ = [then];
    var s = document.createElement('script');
    s.src = ASSETS + 'motorella-extras.min.js';
    s.async = true;
    s.onload = function () { var q = extrasQ; extrasQ = null; if (window.MotorellaExtras) q.forEach(function (f) { f(window.MotorellaExtras); }); };
    s.onerror = function () { extrasQ = null; };
    document.head.appendChild(s);
  }

  // the arc and the nullwrk wordmark, as drawn
  var ARC = 'M0 427.6L542.06 178.88C824.67 49.21 931.86 0 1057.14 0C1091.46 0 1169.08 9.93 1169.08 99.47C1169.08 183.18 1108.56 294.37 1069.6 355.6C1079.06 333.97 1128.17 246.98 1128.17 175.48C1128.17 87.9 1052.09 74.75 994.45 74.75C851.87 74.75 618.57 161.98 434.32 237.65C322.76 283.47 54.97 403.56 0 427.6Z';
  var WORD = 'M55 967V389A42 42 0 0 1 97 347H526A42 42 0 0 1 568 389V967H469V448A16 16 0 0 0 453 432H170A16 16 0 0 0 154 448V967ZM740 347H838V865A16 16 0 0 0 854 881H1138A16 16 0 0 0 1154 865V347H1253V925A42 42 0 0 1 1211 967H782A42 42 0 0 1 740 925ZM1424 55H1524V967H1424ZM1715 55H1815V967H1715ZM2007 347H2106V865A16 16 0 0 0 2122 881H2355A16 16 0 0 0 2371 865V347H2471V865A16 16 0 0 0 2487 881H2719A16 16 0 0 0 2735 865V347H2834V925A42 42 0 0 1 2792 967H2049A42 42 0 0 1 2007 925ZM3001 967V389A42 42 0 0 1 3043 347H3315V432H3116A16 16 0 0 0 3100 448V967ZM3436 347H3530V591A16 16 0 0 0 3558 601L3796 347H3925L3654 637A17 17 0 0 0 3654 660L3944 967H3815L3558 697A16 16 0 0 0 3530 707V967H3436Z';
  window.MotorellaMarks = { arc: ARC, word: WORD };
  function arcSvg(cls) { return '<svg class="' + cls + '" viewBox="0 0 1169.08 427.6" aria-hidden="true"><path fill="currentColor" stroke="currentColor" stroke-width="3" d="' + ARC + '"/></svg>'; }
  // the two together, as on the doors
  function logoSvg(cls) { return '<svg class="' + cls + '" viewBox="0 0 1169.08 427.6" aria-label="nullwrk" role="img"><path fill="currentColor" d="' + ARC + '"/><g transform="translate(531.93 274.73) scale(.120245) translate(-55 -55)"><path fill="currentColor" d="' + WORD + '"/></g></svg>'; }

  // ---- what lies under a thing that stays put while the page moves: the parts of the page one above another at x, from
  // the top of the screen, and whether each is a photo or another dark part (data-mh-theme, as set on the sections)
  function bandsAt(x) {
    var L = [{ t: -1e5, b: 1e5, d: document.body.getAttribute('data-mh-theme') === 'dark', n: null }];
    [].forEach.call(document.querySelectorAll('[data-mh-theme]'), function (n) {
      if (n === document.body || n === document.documentElement) return;
      var r = n.getBoundingClientRect();
      if (r.width < 2 || r.height < 1 || r.left > x || r.right < x) return;
      var o = [];
      L.forEach(function (q) {
        if (q.b <= r.top || q.t >= r.bottom) { o.push(q); return; }
        if (q.t < r.top) o.push({ t: q.t, b: r.top, d: q.d, n: q.n });
        if (q.b > r.bottom) o.push({ t: r.bottom, b: q.b, d: q.d, n: q.n });
      });
      o.push({ t: r.top, b: r.bottom, d: n.getAttribute('data-mh-theme') === 'dark', n: n });
      L = o;
    });
    return L;
  }
  function bandPath(L, want, x, y) {
    var s = '';
    L.forEach(function (q) { if (!!want(q)) s += 'M-80 ' + (q.t - y).toFixed(1) + 'H9000V' + (q.b - y + 0.5).toFixed(1) + 'H-80Z'; });
    return "path('" + (s || 'M0 0Z') + "')";
  }

  // ---- the header's words over the edge of a photo: white on the photo, black on the page, and cut exactly where the
  // edge passes through them. Only while it does: a white copy lies over them, each shown on its own side
  var cutBox = null, cutOn = false, cutMo = null;
  function cutCart() {
    var c = H.cart.cloneNode(true);
    [].forEach.call(c.querySelectorAll('[id]'), function (n) { n.removeAttribute('id'); });
    c.setAttribute('data-ink', 'dark');
    c.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); var t = H.cart.querySelector('.cart-toggle'); if (t) t.click(); });
    return c;
  }
  function cutHeader() {
    if (!H.root) return false;
    var r = H.menu.getBoundingClientRect(), L = H.root.classList.contains('is-menu') ? [] : bandsAt(window.innerWidth / 2).filter(function (q) { return q.b > r.top && q.t < r.bottom; });
    var on = L.some(function (q) { return q.d; }) && L.some(function (q) { return !q.d; });
    if (!on) {
      if (cutOn) { cutOn = false; cutBox.style.display = 'none'; H.root.style.clipPath = ''; if (cutMo) cutMo.disconnect(); }
      return false;
    }
    var three = [H.menu, H.root.querySelector('.m2h-logo'), H.cart];
    if (!cutOn) {
      cutOn = true;
      H.root.classList.add('m2h-now');   // (from here on they change at once, with the edge, and never fade)
      if (!cutBox) {
        cutBox = el('div', 'm2h m2h-now m2h-cut');
        cutBox.setAttribute('aria-hidden', 'true');
        H.root.parentNode.insertBefore(cutBox, H.root.nextSibling);
      }
      cutBox.innerHTML = '';
      three.forEach(function (n, i) {
        var c = i === 2 ? cutCart() : n.cloneNode(true);
        c.tabIndex = -1;
        c.setAttribute('data-ink', 'dark');
        if (i < 2) c.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); n.click(); });
        cutBox.appendChild(c);
      });
      cutBox.style.display = '';
      if ('MutationObserver' in window) {
        if (!cutMo) cutMo = new MutationObserver(function () { if (cutOn && cutBox.lastChild) cutBox.replaceChild(cutCart(), cutBox.lastChild); });
        cutMo.observe(H.cart, { childList: true, subtree: true });
      }
    }
    three.forEach(function (n) { if (n) n.setAttribute('data-ink', 'light'); });
    H.root.style.clipPath = bandPath(L, function (q) { return !q.d; }, 0, 0);
    cutBox.style.clipPath = bandPath(L, function (q) { return q.d; }, 0, 0);
    return true;
  }

  // ---- the wordmark: small, at the left of every page, "Powered by Nullwrk" in plain letters with the arc
  // (a photo as pale as the page itself keeps the mark in its own colour, or it could not be read)
  function paleAt(n) {
    if (!n) return false;
    if (n.__pale != null) return n.__pale;
    n.__pale = false;
    var im = [].slice.call(n.querySelectorAll('img')).sort(function (a, b) { return b.offsetWidth * b.offsetHeight - a.offsetWidth * a.offsetHeight; })[0];
    if (!im) return false;
    var look = function () {
      var u = im.currentSrc || im.src;
      if (!u) return;
      fetch(u, { mode: 'cors' }).then(function (r) { return r.blob(); }).then(function (b) { return createImageBitmap(b); }).then(function (bm) {
        var c = document.createElement('canvas'), w = c.width = 60, h = c.height = 40, x = c.getContext('2d'), s = 0, k = 0;
        x.drawImage(bm, 0, 0, w, h);
        var p = x.getImageData(1, 12, 7, 16).data;
        for (var i = 0; i < p.length; i += 4) { s += 0.2126 * p[i] + 0.7152 * p[i + 1] + 0.0722 * p[i + 2]; k++; }
        n.__pale = s / k > 178;
        markMove();
      }).catch(function () {});
    };
    if (im.complete && im.naturalWidth) look(); else im.addEventListener('load', look, { once: true });
    return false;
  }
  // (it steps aside for words that pass where it stands)
  var markEach = 0, markSoon = 0, clothAt = '';
  // (in the shop the photos are clothes cut out on the white page: the letters turn white along the outline of the piece itself)
  var CLOTH = 576;
  function clothOf(im) {
    var u = im.currentSrc || im.src;
    if (im.__cloth && im.__cloth.u === u) return im.__cloth.m;
    if (!u || !im.complete || !im.naturalWidth) return null;
    var c = im.__cloth = { u: u, m: null };
    fetch(u, { mode: 'cors' }).then(function (r) { return r.blob(); }).then(function (b) { return createImageBitmap(b); }).then(function (bm) {
      var k = CLOTH / Math.max(bm.width, bm.height), w = Math.max(1, Math.round(bm.width * k)), h = Math.max(1, Math.round(bm.height * k));
      var v = document.createElement('canvas'); v.width = w; v.height = h;
      var x = v.getContext('2d'), m = new Uint8Array(w * h);
      x.drawImage(bm, 0, 0, w, h);
      var p = x.getImageData(0, 0, w, h).data;
      for (var i = 0; i < m.length; i++) { var a = p[i * 4 + 3] / 255; m[i] = (0.2126 * p[i * 4] + 0.7152 * p[i * 4 + 1] + 0.0722 * p[i * 4 + 2]) * a + 255 * (1 - a) < 172 ? 1 : 0; }
      c.m = { w: w, h: h, m: m };
      markMove();
    }).catch(function () {});
    return null;
  }
  // the parts of the box that lie on a piece, row by row, in the box's own measure
  function onCloth(box) {
    var out = [], at = '';
    [].forEach.call(document.querySelectorAll('.product-grid .product-image,[data-p="photos"] img' + (phone() ? ',.home-card img,[data-p="other"] img' : '')), function (im) {
      var r = im.getBoundingClientRect();
      if (r.width < 8 || r.height < 8 || r.left > box.right || r.right < box.left || r.top > box.bottom || r.bottom < box.top) return;
      at += [r.left, r.top, r.width].map(Math.round) + ' ';
      var g = clothOf(im), card = im.closest('.product-card');
      if (!g) return;
      // (a piece still fading in: look again in a moment)
      if (!im.closest('.m2-turn.is-live') && +getComputedStyle(im).opacity < 0.5 || (card && +getComputedStyle(card).opacity < 0.5)) { clearTimeout(markSoon); markSoon = setTimeout(markMove, 120); return; }
      var z = Math.min(r.width / g.w, r.height / g.h), ox = r.left + (r.width - g.w * z) / 2, oy = r.top + (r.height - g.h * z) / 2;
      for (var y = Math.floor(box.top) - 1; y < box.bottom + 2; y += 0.5) {
        var gy = Math.floor((y + 0.25 - oy) / z);
        if (gy < 0 || gy >= g.h) continue;
        for (var x = Math.floor(box.left) - 1, a = null; x <= box.right + 2.5; x += 0.5) {
          var gx = Math.floor((x + 0.25 - ox) / z), on = x < box.right + 2 && gx >= 0 && gx < g.w && g.m[gy * g.w + gx];
          if (on && a === null) a = x;
          if (!on && a !== null) { out.push([a - box.left, y - box.top, x - box.left]); a = null; }
        }
      }
    });
    if (at !== clothAt) { clothAt = at; clearTimeout(markSoon); markSoon = setTimeout(markMove, 90); }
    return out;
  }
  // It is always on the page, over whatever passes under it, and leaves only when the footer is scrolled up to it. On a
  // page so short that the footer is there from the start it stands just above the footer instead.
  function footTop() { var t = 1e9; [].forEach.call(document.querySelectorAll('.m2f-links,.m2n'), function (n) { var q = n.getBoundingClientRect(); if (q.height > 1) t = Math.min(t, q.top); }); return t; }
  // (on a product's page the squares for its pictures stand at the left too: it waits just below them, and on a phone, where
  // they go with the page, just above the place they have when the page opens)
  function bySquares(left, right, top, h) {
    var n = document.querySelector('[data-p="dots"],.m2p-dots'), d = n && n.getBoundingClientRect();
    if (!d || !d.height || d.left >= right + 14 || d.right <= left) return 0;
    if (!narrow()) return d.bottom > 0 ? Math.max(0, Math.round(d.bottom + 28 - top)) : 0;
    var t = d.top + window.scrollY, b = d.bottom + window.scrollY;
    return top + h + 16 > t && top - 16 < b ? Math.round(t - 16 - h - top) : 0;
  }
  function stand(top, h, want) {
    var F = footTop(), rest = F + window.scrollY, dy = want;
    if (rest < top + dy + h + 30) dy = Math.round(Math.max(64 - top, rest - 30 - h - top));
    var b = top + dy + h;
    return { dy: dy, away: window.scrollY > 4 && F < b + Math.min(46, rest - b - 8) };
  }
  // From one page to the next it does not go: how it looks and where it stood on each page are kept, the site's head code
  // draws it before the page is painted (#m2-mark0), and here the real one takes its place, in the same spot, at once.
  // Over a photo that still fades in it is off-black at first and turns white, at once, when the photo is half there.
  var MARK_KEY = 'm2_mark', early = document.getElementById('m2-mark0'), arriving = true, arrivedBy = Date.now() + 5000, markKept = null;
  function markKeep(o) {
    try {
      var k = markKept || JSON.parse(localStorage.getItem(MARK_KEY) || 'null') || {};
      if ('h' in o) { k.h = o.h; k.w = !!o.w; k.c = MARK_CSS; if (k.kind !== o.kind) { k.kind = o.kind; k.at = {}; } }
      if (o.at != null) {
        var p = location.pathname.replace(/\/$/, '') + '|' + window.innerWidth + 'x' + window.innerHeight;
        k.at = k.at || {};
        if (k.at[p] === o.at) { markKept = k; return; }
        if (Object.keys(k.at).length > 40) k.at = {};
        k.at[p] = o.at;
      }
      markKept = k;
      localStorage.setItem(MARK_KEY, JSON.stringify(k));
    } catch (e) {}
  }
  function markWas() {
    try { var k = markKept || (markKept = JSON.parse(localStorage.getItem(MARK_KEY) || 'null') || {}); return (k.at || {})[location.pathname.replace(/\/$/, '') + '|' + window.innerWidth + 'x' + window.innerHeight] || 0; } catch (e) { return 0; }
  }
  function earlyOff() { if (early && early.parentNode) early.parentNode.removeChild(early); early = null; }
  var MW = null, sideLabel = null, markRaf = 0;
  function markMove() { cancelAnimationFrame(markRaf); markRaf = requestAnimationFrame(markNow); }
  function markNow() {
    var dress = !!document.querySelector('[data-p="photos"]');
    // (with the lining the page goes on past its end: the shop's own words at the top left make room for the footer's)
    var bar = SHOP && document.querySelector('.sidebar'), links = bar && document.querySelector('.m2f-links');
    if (links) bar.classList.toggle('m2-bar-away', !!lin && links.getBoundingClientRect().top < 176);
    var seen = 1;
    if (arriving) {
      seen = +getComputedStyle(document.body).opacity;
      if (seen > 0.99 && !document.querySelector('[data-product-page].is-loading') || Date.now() > arrivedBy) { arriving = false; seen = 1; setTimeout(function () { [MW, sideLabel].forEach(function (m) { if (m) m.root.classList.add('is-set'); }); }, 120); }
      else markMove();
    }
    var still = arriving && (seen < 0.02 || !!document.querySelector('[data-product-page].is-loading'));   // (nothing to go by yet)
    if (sideLabel) {
      var lh = narrow() ? 46 : 56, lp = still ? { dy: markWas(), away: false } : stand(window.innerHeight / 2 - lh / 2, lh, bySquares(0, narrow() ? 78 : 94, window.innerHeight / 2 - lh / 2, lh));
      sideLabel.root.style.translate = '0 ' + lp.dy + 'px';
      sideLabel.root.classList.toggle('is-away', lp.away);
      if (!arriving && !lp.away) markKeep({ at: lp.dy });
    }
    if (!MW) return;
    var cs = getComputedStyle(MW.root), bx = parseFloat(cs.left), by = parseFloat(cs.top) + parseFloat(cs.marginTop), bw = parseFloat(cs.width), bh = parseFloat(cs.height), dy;
    var st = still ? { dy: markWas(), away: false } : stand(by, bh, bySquares(bx, bx + bw, by, bh));
    dy = st.dy;
    MW.root.style.translate = '0 ' + dy + 'px';
    var box = { left: bx, right: bx + bw, top: by + dy, bottom: by + dy + bh };
    MW.root.classList.toggle('is-away', st.away);
    if (!arriving && !st.away) markKeep({ at: dy });
    var L = bandsAt(box.left + 10), white = function (q) { return XP.box === 'none' && (XP.photos === 'white' && q.d && !paleAt(q.n) || XP.color === 'glass' && q.d && !paleAt(q.n)); };
    if (seen < 0.5) { MW.k.style.clipPath = ''; MW.w.style.clipPath = "path('M0 0Z')"; return; }
    var on = (SHOP || dress || phone()) && XP.box === 'none' && (XP.photos === 'white' || XP.color === 'glass') ? onCloth(box) : [];
    if (on.length) {
      var cut = on.map(function (q) { return 'M' + q[0].toFixed(1) + ' ' + q[1].toFixed(1) + 'H' + q[2].toFixed(1) + 'v.5H' + q[0].toFixed(1) + 'Z'; }).join('');
      MW.k.style.clipPath = "path(evenodd,'M-80 -80H900V900H-80Z" + cut + "')";
      MW.w.style.clipPath = "path('" + cut + "')";
      return;
    }
    MW.k.style.clipPath = bandPath(L, function (q) { return !white(q); }, 0, box.top);
    MW.w.style.clipPath = bandPath(L, white, 0, box.top);
  }
  function wordmark(chosen) {
    if (MW) { MW.root.parentNode.removeChild(MW.root); MW = null; }
    if (XP.mark !== 'label' && sideLabel) { sideLabel.kill(); sideLabel = null; }
    if (XP.mark === 'label') {
      extras(function (X) {
        if (XP.mark !== 'label') return;
        if (sideLabel) sideLabel.set(XP.label);
        else {
          sideLabel = X.label({
            color: XP.label, go: markGo, quiet: !!early,
            ready: earlyOff,
            // (at rest: a picture of it for the next page)
            shot: function (u, w, h) { if (XP.mark === 'label') markKeep({ kind: 'label', h: '<div class="mx-label" aria-hidden="true"><img alt="" decoding="sync" style="display:block;width:' + w + 'px;height:' + h + 'px" src="' + u + '"></div>' }); }
          });
        }
        markNow();
      });
    }
    if (XP.mark === 'off') markKeep({ kind: 'off', h: '' }); else if (XP.mark === 'label' && chosen) markKeep({ kind: 'label', h: '' });
    if (XP.mark === 'off' || XP.mark === 'label' && chosen) earlyOff();
    if (XP.mark !== 'powered') return;
    // (in a box the lettering is the colour chosen, or the one that can be read on it)
    var ink = XP.box === 'none' ? XP.color : XP.box === 'black' || XP.box === 'blue' ? 'white' : XP.color === 'glass' || XP.color === XP.box ? 'black' : XP.color;
    var b = btn('m2w wp-' + XP.place + ' wc-' + ink + ' wb-' + XP.box, document.documentElement);   // (on <html>, not in the page: the page fades in, and it must not)
    b.setAttribute('aria-label', 'Powered by Nullwrk');
    function copy(c) {
      var n = el('span', 'm2w-c ' + c, b);
      n.setAttribute('aria-hidden', 'true');
      n.innerHTML = arcSvg('m2w-a') + '<span class="m2w-t"><i>Powered by </i><b>Nullwrk</b></span>';
      return n;
    }
    if (ink === 'glass') {
      var df = el('span', '', b);
      df.innerHTML = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><linearGradient id="m2gw" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".92"/><stop offset=".5" stop-color="#fff" stop-opacity=".58"/><stop offset="1" stop-color="#fff" stop-opacity=".74"/></linearGradient><linearGradient id="m2gk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a4152" stop-opacity=".4"/><stop offset=".5" stop-color="#3a4152" stop-opacity=".58"/><stop offset="1" stop-color="#3a4152" stop-opacity=".44"/></linearGradient></svg>';
    }
    MW = { root: b, k: copy('k'), w: copy('w') };
    b.addEventListener('click', markGo);
    markKeep({ kind: 'powered' + XP.place + (XP.box === 'none' ? '' : 'b'), h: b.outerHTML, w: XP.box === 'none' && (XP.photos === 'white' || ink === 'glass') });
    if (chosen) b.classList.add('is-set');
    else if (!early) { b.style.opacity = '0'; requestAnimationFrame(function () { requestAnimationFrame(function () { b.style.opacity = ''; }); }); }
    markNow();
    earlyOff();
  }
  // (to the Nullwrk part at the end of the page, or to About where there is none)
  function markGo() {
    var n = document.querySelector('.m2n');
    if (n && n.getBoundingClientRect().height) window.scrollTo({ top: n.getBoundingClientRect().top + window.scrollY - 90, behavior: reduce ? 'auto' : 'smooth' });
    else goTo(P.about);
  }
  function wordmarks() {
    xpWhen('mark color box photos place label', wordmark);
    window.addEventListener('scroll', markMove, { passive: true, capture: true });   // (a phone's row of photos scrolls by itself)
    window.addEventListener('resize', markMove);
    window.addEventListener('load', markMove);
    // (the shop's pieces move about when the filter changes, without the page scrolling)
    if (SHOP) ['click', 'change'].forEach(function (t) {
      document.addEventListener(t, function () { var end = Date.now() + 1600; clearInterval(markEach); markEach = setInterval(function () { markMove(); if (Date.now() > end) clearInterval(markEach); }, 40); }, true);
    });
    [500, 1500, 3000].forEach(function (t) { setTimeout(markMove, t); });
    if ('ResizeObserver' in window) new ResizeObserver(markMove).observe(document.body);
  }

  // ---- the doors between two pages. They shut, the next page opens behind them (its head code has them shut before
  // anything is painted), and they open. Each carries the whole logo in the same place and shows its half of it
  var DR = null;
  function doorsMake() {
    if (DR) { DR.root.className = 'm2dr d-' + XP.doorColor + (DR.root.classList.contains('is-shut') ? ' is-shut' : ''); return DR; }
    var r = el('div', 'm2dr d-' + XP.doorColor);
    r.setAttribute('aria-hidden', 'true');
    // (frosted: both sheets of blur lie under both doors, each as wide as the screen, and the white of the glass is on
    // the doors above them. Were it on the sheets, the second would blur the first one's white into a pale strip at the join)
    var gs = ['a', 'b'].map(function (k) { var g = el('div', 'm2dr-d m2dr-g ' + k, r); return { d: g, p: el('i', 'm2dr-p', g) }; });
    var ds = ['a', 'b'].map(function (k) {
      var d = el('div', 'm2dr-d m2dr-f ' + k, r);
      var m = el('div', 'm2dr-m', d);
      m.innerHTML = logoSvg('');
      return { d: d, m: m, s: m.firstChild };
    });
    function size() {
      var W = document.documentElement.clientWidth || window.innerWidth, h = Math.round(W / 2), w = Math.round(Math.min(W * (narrow() ? 0.78 : 0.46), 620)), x = Math.round((W - w) / 2);
      ds.forEach(function (o, i) {
        o.d.style.left = (i ? h : 0) + 'px';
        o.d.style.width = (i ? W - h : h) + 'px';
        gs[i].d.style.left = o.d.style.left;
        gs[i].d.style.width = o.d.style.width;
        gs[i].p.style.left = (i ? -h : 0) - 80 + 'px';
        gs[i].p.style.width = W + 160 + 'px';
        o.m.style.left = (i ? -h : 0) + 'px';
        o.m.style.width = W + 'px';
        o.s.style.width = w + 'px';
        o.s.style.left = x + 'px';
      });
    }
    // (on <html>, not in the page: the page itself fades in as it opens, and the doors must not)
    document.documentElement.appendChild(r);
    size();
    window.addEventListener('resize', size);
    return (DR = { root: r, size: size });
  }
  function doors(shut, still) {
    var o = doorsMake();
    if (still) o.root.classList.add('is-still');
    void o.root.offsetWidth;
    o.root.classList.toggle('is-shut', shut);
    void o.root.offsetWidth;
    if (still) o.root.classList.remove('is-still');
  }
  function goTo(url) {
    if (!XP.doors || reduce || LANDING) { location.href = url; return; }
    if (H.root) setMenu(false);
    doors(true);
    setTimeout(function () {
      try { sessionStorage.setItem('m2_door', JSON.stringify({ c: XP.doorColor, t: Date.now() })); } catch (e) {}
      location.href = url;
      setTimeout(function () { doors(false); }, 5000);   // (the page did not change after all)
    }, 600);
  }
  window.MotorellaGo = goTo;
  function doorways() {
    var de = document.documentElement;
    if (de.classList.contains('m2-shut')) {
      doors(true, true);
      de.classList.remove('m2-shut', 'm2-shut-steel', 'm2-shut-frosted', 'm2-shut-blue');
      var t0 = performance.now(), open = function () { if (open.done) return; open.done = true; setTimeout(function () { doors(false); }, Math.max(60, 320 - (performance.now() - t0))); };
      if (document.readyState === 'complete') open(); else { window.addEventListener('load', open); setTimeout(open, 1300); }
    }
    try { sessionStorage.removeItem('m2_door'); } catch (e) {}
    window.addEventListener('pageshow', function (e) { if (e.persisted) { if (DR) doors(false, true); xpRead(); xpOn.forEach(function (o) { try { o.f(true); } catch (x) {} }); } });
    document.addEventListener('click', function (e) {
      if (!XP.doors || reduce || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target.closest && e.target.closest('a[href]');
      if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
      var u;
      try { u = new URL(a.href, location.href); } catch (x) { return; }
      if (u.origin !== location.origin || !/^\/motorella/.test(u.pathname) || (u.pathname === location.pathname && u.search === location.search)) return;
      e.preventDefault();
      goTo(u.href);
    });
    // (chosen in Preferences: they shut and open once, to show what they are)
    xpWhen('doors doorColor', function (chosen) {
      if (!chosen || !XP.doors || reduce) return;
      doorsMake();
      doors(true);
      clearTimeout(doorways.t);
      doorways.t = setTimeout(function () { doors(false); }, 1150);
    });
  }

  // ---- the lining under the end of the page
  var lin = null;
  function lining() {
    xpWhen('lining liningColor', function (chosen) {
      if (!XP.lining) { if (lin) { lin.kill(); lin = null; } return; }
      extras(function (X) {
        if (!XP.lining) return;
        if (lin) { lin.set(XP.liningColor); return; }
        var de = document.documentElement, end = de.scrollHeight - window.innerHeight - window.scrollY < 240;
        lin = X.lining({ color: XP.liningColor });
        if (chosen && end) requestAnimationFrame(function () { window.scrollTo({ top: de.scrollHeight, behavior: reduce ? 'auto' : 'smooth' }); });
      });
    });
  }

  // ---- the seal on a product's last photo (the one that turns over: it sits on the front and turns with it). Peeled off,
  // it stays off until the page is opened again
  var sealAt = null, sealNow = null, sealOff = false;
  function sealOn(f, turned) {
    sealAt = f ? { f: f, turned: !!turned } : null;
    seal();
  }
  function seal() {
    if (sealNow) { sealNow.kill(); sealNow = null; }
    if (!XP.seal || !sealAt || sealOff) return;
    var at = sealAt;
    extras(function (X) {
      if (!XP.seal || sealAt !== at || sealOff || sealNow) return;
      sealNow = X.seal(at.f, { color: XP.sealColor, turned: at.turned, gone: function () { sealOff = true; } });
    });
  }

  var MARK_CSS = [
    '.m2w{position:fixed;z-index:45;left:38px;top:50%;width:62px;height:50px;margin:-25px 0 0;padding:0;background:none;border:0;border-radius:0;cursor:pointer;text-align:left;text-transform:uppercase;letter-spacing:0;font:400 8.6px/10.5px ' + F + ';-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent;transition:opacity .35s ease}.m2w.is-set,.mx-label.is-set{transition:opacity .35s ease,translate .35s cubic-bezier(.2,.75,.15,1)}',
    '.m2w::after{content:"";position:absolute;inset:-10px -12px}.m2w.is-away{opacity:0!important;pointer-events:none}',
    '.m2w-c{position:absolute;inset:0;display:block}.m2w-c.k{color:#1b1c1f}.m2w-c.w{color:#fff}.m2w-a{display:block;width:62px;height:auto;overflow:visible}',
    '.m2w-t{position:absolute;left:0;top:29px;white-space:nowrap}.m2w-t i,.m2w-t b{display:block;font-style:normal}.m2w-t b{font-weight:700}',
    '.m2w.wp-beside{width:122px;height:21px;margin-top:-10px}.wp-beside .m2w-a{width:52px}.wp-beside .m2w-t{left:61px;top:-1px}',
    '.m2w.wp-edge{left:10px;width:30px;height:134px;margin-top:-67px}.wp-edge .m2w-a{width:30px}.wp-edge .m2w-t{left:10px;top:19px;width:11px;writing-mode:vertical-rl;transform:rotate(180deg);letter-spacing:.03em}.wp-edge .m2w-t i,.wp-edge .m2w-t b{display:inline;white-space:pre}',
    '.wc-grey .m2w-c.k{color:#a4a5a9}.wc-blue .m2w-c.k{color:#1c3eec}.wc-white .m2w-c.k{color:#fff}.wb-grey.wc-grey .m2w-c.k{color:#1b1c1f}',
    '.wc-glass .m2w-a path{stroke:none}.wc-glass .w .m2w-a path{fill:url(#m2gw)}.wc-glass .k .m2w-a path{fill:url(#m2gk)}.wc-glass .w .m2w-t{color:rgba(255,255,255,.82)}.wc-glass .k .m2w-t{color:rgba(58,65,82,.64)}',
    '.wb-glass::before,.wb-grey::before,.wb-black::before,.wb-blue::before{content:"";position:absolute;inset:-14px -16px -13px;background:#d0d1d4}.wb-black::before{background:#1b1c1f}.wb-blue::before{background:#1c3eec}.wb-glass::before{background:rgba(244,245,247,.5);' + PANEL_BLUR.replace(/9px/g, '14px') + '}',
    '.wp-beside.wb-glass::before,.wp-beside.wb-grey::before,.wp-beside.wb-black::before,.wp-beside.wb-blue::before{inset:-13px -15px}.wp-edge.wb-glass::before,.wp-edge.wb-grey::before,.wp-edge.wb-black::before,.wp-edge.wb-blue::before{inset:-10px -4px -10px -10px}',
    '@media (max-width:' + NARROW + 'px){.m2w{left:16px;width:54px;font-size:7.6px;line-height:9.4px}.m2w::after{inset:-6px}.m2w-a{width:54px}.m2w-t{top:26px}.m2w.wp-beside{width:108px}.wp-beside .m2w-t{top:0}.m2w.wp-edge{left:5px}.m2w.wb-glass::before,.m2w.wb-grey::before,.m2w.wb-black::before,.m2w.wb-blue::before{left:-60px}.wp-edge .m2w-a{width:26px}.wp-edge .m2w-t{top:17px;left:8px}}',
    // (the one drawn by the head code: off-black on the empty page, and on the home page white as the photo comes in)
    '#m2-mark0{pointer-events:none}#m2-mark0 .m2w-c.w{opacity:0}html.mh-on #m2-mark0.is-home .m2w-c.w{opacity:1;transition:opacity 0s .13s}html.mh-on #m2-mark0.is-home .m2w-c.k{opacity:0;transition:opacity 0s .13s}',
    '.mx-label{position:fixed;z-index:45;left:0;top:50%;transform:translateY(-50%);margin:0;padding:0;border:0;background:none;line-height:0}'
  ].join('');

  // ---- the settings themselves: columns like the shop's filter, small circles beside the words
  var XP_CSS = MARK_CSS + [
    '.m2h-now .m2h-menu,.m2h-now .m2h-logo,.m2h-now .m2h-cart{transition:none!important}.m2h-cut *{transition:none!important}',
    // the doors
    '.m2dr{position:fixed;inset:0;z-index:2147483000;pointer-events:none;overflow:hidden;color:#1b1c1f;visibility:hidden;transition:visibility 0s .58s}.m2dr.is-shut{visibility:visible;transition:visibility 0s}',
    '.m2dr-d{position:absolute;top:0;bottom:0;overflow:hidden;transition:transform .56s cubic-bezier(.6,0,.18,1)}.m2dr-d.a{transform:translateX(-101%)}.m2dr-d.b{transform:translateX(101%)}.is-shut .m2dr-d{transform:none;pointer-events:auto}.m2dr.is-still,.is-still .m2dr-d{transition:none!important}',
    '.m2dr-p{position:absolute;top:-80px;bottom:-80px}.m2dr-m{position:absolute;top:0;bottom:0}.m2dr-m svg{position:absolute;top:50%;transform:translateY(-50%);display:block}',
    '.m2dr-g{display:none}.d-steel .m2dr-f.a{background:linear-gradient(90deg,#d3d4d7,#e4e5e7 72%,#dcdde0)}.d-steel .m2dr-f.b{background:linear-gradient(270deg,#d3d4d7,#e4e5e7 72%,#dcdde0)}',
    '.d-frosted .m2dr-g{display:block}.d-frosted .m2dr-f{background:rgba(250,250,250,.56)}.m2dr-p{-webkit-backdrop-filter:blur(22px);backdrop-filter:blur(22px)}',
    '.m2dr.d-blue{color:#fff}.d-blue .m2dr-f{background:#1c3eec}',
    '.m2dr-f.a::after{content:"";position:absolute;right:0;top:0;bottom:0;width:1px;background:rgba(27,28,31,.18)}.d-blue .m2dr-f.a::after{background:rgba(255,255,255,.3)}',
    // the arc beside NULLWRK in the shop, and the words that stand there until that line has clothes
    '.m2-arc{display:inline-block;width:20px;height:auto;margin-right:6px;vertical-align:1px;overflow:visible}',
    'html.m2.mh-shop .product-grid > .m2-none{grid-column:1/-1!important}',
    // (the box under the tape: once the tape is off it opens from its middle to both sides, and its words come in after it)
    '.m2-tag.m2-tape-b{position:absolute;z-index:3;transform:translate(-50%,-50%);background:rgba(255,255,255,.92);opacity:0;pointer-events:none;clip-path:inset(0 50% round 3px)}.m2-tape-b span{display:block;opacity:0}',
    '.m2-tag.m2-tape-b.is-on{opacity:1;pointer-events:auto;clip-path:inset(0 0 round 3px);transition:opacity .16s ease .14s,clip-path .62s cubic-bezier(.22,.8,.2,1) .14s}.m2-tape-b.is-on span{opacity:1;transition:opacity .42s ease .42s}',
    '.m2-tag.m2-tape-b.is-in{clip-path:none;transition:color .2s ease,border-color .2s ease}@media (prefers-reduced-motion:reduce){.m2-tag.m2-tape-b,.m2-tag.m2-tape-b.is-on{clip-path:none}}',
    '.m2-tag{height:26px;box-sizing:border-box;margin:0;padding:0 13px;border:1px solid #e3e3e3;border-radius:3px;background:rgba(255,255,255,.72);cursor:pointer;font:700 10px/24px ' + F + ';letter-spacing:.08em;text-transform:uppercase;color:#4a4a4d;transition:color .2s ease,border-color .2s ease}@media (any-hover:hover){.m2-tag:hover{color:#111;border-color:#c9c9cb}}',
    'html.m2 .sidebar{transition:opacity .3s ease}html.m2 .sidebar.m2-bar-away{opacity:0;pointer-events:none}',
    '.m2-taped > .mh-soldout{display:none!important}html:has(.m2-taped:hover) .mh-tip{opacity:0!important}',
    // the settings, inside the notice and in its lettering: bold heads with the words under them, as in the shop's filter,
    // each chosen by a small filled circle
    '.m2k.is-exp{max-height:calc(100vh - 32px);overflow-y:auto;scrollbar-width:none}',
    '.m2k-exp{display:inline-block;margin:14px 0 2px;padding:0;background:none;border:0;cursor:pointer;text-decoration:none;font:700 9.5px/12px ' + F + ';letter-spacing:.08em;text-transform:uppercase;color:' + INK + '}.m2k-exp i{font-style:normal;font-weight:400;margin-left:6px}',
    '.m2e-w{display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s cubic-bezier(.2,.75,.15,1)}.is-exp .m2e-w{grid-template-rows:1fr}.m2e-w > div{min-height:0;overflow:hidden}.is-exp .m2e-w:not(.m2e-go) > div{overflow:visible}',
    '.m2e{display:flex;flex-wrap:wrap;gap:22px 58px;padding:16px 0 6px;opacity:0;transition:opacity .35s ease}.is-exp .m2e{opacity:1;transition-delay:.08s}',
    '.m2e-g{display:flex;flex-direction:column;align-items:flex-start}.m2e-g[hidden],.m2e-s[hidden],.m2e-r[hidden]{display:none}.m2e-h{margin:0 0 9px;font:700 9.5px/14px ' + F + ';letter-spacing:.08em;text-transform:uppercase;color:' + INK + '}',
    '.m2e-r{display:flex;align-items:center;min-height:22px}.m2e button{display:inline-flex;align-items:center;gap:7px;height:22px;padding:0;margin:0;background:none;border:0;cursor:pointer;text-decoration:none!important;white-space:nowrap;font:400 9.5px/22px ' + F + ';letter-spacing:.06em;text-transform:uppercase;color:' + INK + ';-webkit-tap-highlight-color:transparent}',
    '.m2e-o{flex:none;margin-top:-2px;box-sizing:border-box;width:7px;height:7px;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(0,0,0,.5);transition:background-color .2s ease,box-shadow .2s ease}.is-on > .m2e-o{background:#111;box-shadow:none}@media (any-hover:hover){.m2e button:hover > .m2e-o:not(.sw){box-shadow:inset 0 0 0 1px #111}}',
    // (dots of colour alone: the one chosen is the larger)
    '.m2e-o.sw,.is-on > .m2e-o.sw{width:9px;height:9px;background:var(--c);box-shadow:inset 0 0 0 1px rgba(0,0,0,.16);transform:scale(.56);transition:transform .25s cubic-bezier(.2,.75,.15,1)}.is-on > .m2e-o.sw{transform:none}@media (any-hover:hover){.m2e button:not(.is-on):hover > .m2e-o.sw{transform:scale(.78)}}',
    '.m2e-s{display:inline-flex;margin-left:10px}.m2e-r > button:not(:last-child){min-width:106px}.m2e-s button{width:17px;justify-content:center;gap:0}',
    '.m2e button:focus-visible,.m2k-exp:focus-visible{outline:1px solid #111;outline-offset:3px}',
    '@media (max-width:' + NARROW + 'px){.m2k.is-exp{max-height:80vh}.m2e{display:grid;grid-template-columns:1fr 1fr;gap:22px 16px}.m2e-g.is-wide{grid-column:1/-1}.m2e-s button{width:24px}.m2e button,.m2e-r{height:28px;min-height:28px}}'
  ].join('');
  function settings(parent) {
    var root = el('div', 'm2e', parent), all = [];
    function group(title, wide) {
      var g = el('div', 'm2e-g' + (wide ? ' is-wide' : ''), root);
      g.setAttribute('role', 'group');
      g.setAttribute('aria-label', title);
      el('div', 'm2e-h', g, title);
      return g;
    }
    function item(par, word, role, on, go, sw, quiet) {
      var b = btn('', par), o = el('span', 'm2e-o' + (sw ? ' sw' : ''), b);
      if (sw) o.style.setProperty('--c', sw);
      if (quiet) { b.setAttribute('aria-label', word); b.title = word; } else el('span', '', b, word);
      b.setAttribute('role', role);
      b.addEventListener('click', function (e) { e.stopPropagation(); go(); });
      all.push(function () { var y = !!on(); b.classList.toggle('is-on', y); b.setAttribute('aria-checked', y ? 'true' : 'false'); });
      return b;
    }
    function list(par, key, quiet) {
      XP_LIST[key].forEach(function (o) {
        var p = {};
        p[key] = o[0];
        item(quiet ? par : el('div', 'm2e-r', par), o[1], 'radio', function () { return XP[key] === o[0]; }, function () { xpSet(p); }, quiet && o[2], quiet);
      });
    }
    function show(n, when) { all.push(function () { n.hidden = !when(); }); }
    var g = group('Experience');
    item(el('div', 'm2e-r', g), 'Default', 'radio', function () { return xpIs(XP_DEF); }, function () { xpSet(XP_DEF); });
    item(el('div', 'm2e-r', g), 'Simple', 'radio', function () { return xpIs(XP_SIMPLE); }, function () { xpSet(XP_SIMPLE); });
    g = group('Features', true);
    [['tiles', 'Office tiles'], ['clothes', 'Moving clothes'], ['turn', 'Front and back'], ['doors', 'Page doors', 'doorColor'], ['lining', 'Page lining', 'liningColor'], ['seal', 'Product seal', 'sealColor'], ['tape', 'Sold out tape']].forEach(function (f) {
      var r = el('div', 'm2e-r', g);
      if (f[0] === 'clothes') show(r, function () { return !phone(); });
      item(r, f[1], 'checkbox', function () { return XP[f[0]]; }, function () { var p = {}; p[f[0]] = !XP[f[0]]; xpSet(p); });
      if (!f[2]) return;
      var s = el('span', 'm2e-s', r);
      s.setAttribute('role', 'group');
      s.setAttribute('aria-label', f[1] + ' colour');
      list(s, f[2], true);
      all.push(function () { s.style.visibility = XP[f[0]] ? '' : 'hidden'; });
    });
    g = group('Wordmark');
    list(g, 'mark');
    g = group('Colour');
    list(g, 'color');
    show(g, function () { return XP.mark === 'powered'; });
    g = group('Colour');
    list(g, 'label');
    show(g, function () { return XP.mark === 'label'; });
    g = group('Box');
    list(g, 'box');
    show(g, function () { return XP.mark === 'powered'; });
    g = group('Position');
    list(g, 'place');
    show(g, function () { return XP.mark === 'powered'; });
    g = group('On photos');
    list(g, 'photos');
    show(g, function () { return XP.mark === 'powered' && XP.box === 'none'; });
    xpUi = function () { all.forEach(function (f) { f(); }); };
    xpUi();
    return root;
  }

  // ------------------------------------------------------------------------------------------------ start
  function start() {
    var st = el('style');
    st.id = 'm2-css';
    st.textContent = CSS;
    document.head.appendChild(st);
    document.documentElement.classList.add('m2');
    // the 404 page: only "404" in Arial on white, nothing else
    if (/^\s*(404|not found)/i.test(document.title) && document.querySelector('.utility-page-wrap')) {
      document.documentElement.classList.add('m2-404');
      var s4 = el('style');
      s4.textContent = 'html.m2-404,html.m2-404 body{background:#fff!important;margin:0;height:100%}' +
        'html.m2-404 body > *:not(.m2-404-t){display:none!important}' +
        '.m2-404-t{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;margin:0;font:400 10px/1 Arial,Helvetica,sans-serif;color:' + INK + ';letter-spacing:.02em}';
      document.head.appendChild(s4);
      el('p', 'm2-404-t', document.body, '404');
      return;
    }
    if (LANDING) document.documentElement.classList.add('m2-landing');
    xpRead();
    var sx = el('style');
    sx.textContent = XP_CSS;
    document.head.appendChild(sx);
    if (!LANDING) {
      doorways();
      notify.build();
      header();
      cart();
      info.watchOld();
      if (SHOP) { document.documentElement.classList.add('m2-shopend'); shop(); productEnd(); }
      else if (path === P.product) { var pm = document.querySelector('[data-product-page]'); if (pm) productTemplate(pm); siteEnd(false); }
      else if (path === P.home) { var hm = document.querySelector('.home-main'); if (hm) homePage(hm); siteEnd(false); }
      else if (path === P.looks || path === P.archive || /^\/motorella-classic/.test(path)) siteEnd(true);
      if (DOCS[path]) docPage(DOCS[path]);
      wordmarks();
      lining();
    }
    cookies();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
