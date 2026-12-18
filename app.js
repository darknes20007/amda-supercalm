/**
 * Configuración principal de la tienda AMDA.
 * Edita este bloque para actualizar precios, sobres, order bump o tu Pixel de Meta Ads.
 */
const AMDA_CONFIG = {
  storeName: 'AMDA',
  productName: 'SuperCalm (Fresas con Crema)',
  whatsappNumber: '584123534275',
  // Verifica la cantidad exacta de sobres/porciones en tu ficha de Dropanas (ID 21377) y ajusta este número si cambia.
  servingsPerPack: 20,
  // Pega aquí tu ID de Meta Pixel cuando lo tengas (ej. '123456789012345'). Déjalo vacío para desactivarlo.
  metaPixelId: '1886103602572856',
  offers: {
    pack1: {
      id: 'pack1',
      qty: 1,
      title: '1 Unidad — Prueba',
      subtitle: 'Ideal para probar tu ritual nocturno',
      price: 25,
      compareAt: 32,
      badge: '',
      savings: 7,
      default: false
    },
    pack2: {
      id: 'pack2',
      qty: 2,
      title: '2 Unidades — Rutina Completa',
      subtitle: 'Ahorra $8 · Solo $21 por unidad',
      price: 42,
      compareAt: 50,
      badge: 'MÁS VENDIDO',
      savings: 8,
      default: true
    },
    pack3: {
      id: 'pack3',
      qty: 3,
      title: '3 Unidades — Pack Ahorro',
      subtitle: 'Ahorra $18 · Solo $19 por unidad',
      price: 57,
      compareAt: 75,
      badge: 'MEJOR PRECIO',
      savings: 18,
      default: false
    }
  },
  orderBump: {
    enabled: true,
    id: 'bump-extra-unit',
    qty: 1,
    title: 'Agregar 1 Unidad Extra de SuperCalm',
    subtitle: 'Oferta exclusiva de este pedido (precio normal $25).',
    price: 17,
    image: 'assets/hero-drink.png'
  }
};

const VENEZUELA_LOCATIONS = {
  Amazonas: ['Puerto Ayacucho', 'San Fernando de Atabapo', 'Maroa', 'Otra ciudad...'],
  Anzoátegui: [
    'Barcelona',
    'Puerto La Cruz',
    'Lechería',
    'Guanta',
    'El Tigre',
    'Anaco',
    'Cantaura',
    'Otra ciudad...'
  ],
  Apure: ['San Fernando de Apure', 'Guasdualito', 'Achaguas', 'Biruaca', 'Otra ciudad...'],
  Aragua: [
    'Maracay',
    'Turmero',
    'Cagua',
    'La Victoria',
    'El Limón',
    'Villa de Cura',
    'Palo Negro',
    'Otra ciudad...'
  ],
  Barinas: ['Barinas', 'Socopó', 'Barinitas', 'Santa Bárbara', 'Sabaneta', 'Otra ciudad...'],
  Bolívar: [
    'Puerto Ordaz',
    'San Félix',
    'Ciudad Bolívar',
    'Upata',
    'Caicara del Orinoco',
    'Santa Elena de Uairén',
    'Otra ciudad...'
  ],
  Carabobo: [
    'Valencia',
    'Naguanagua',
    'San Diego',
    'Puerto Cabello',
    'Guacara',
    'Tocuyito',
    'Los Guayos',
    'Otra ciudad...'
  ],
  Cojedes: ['San Carlos', 'Tinaquillo', 'Tinaco', 'Otra ciudad...'],
  'Delta Amacuro': ['Tucupita', 'Casacoima', 'Pedernales', 'Otra ciudad...'],
  'Distrito Capital (Caracas)': [
    'Libertador (Centro / Oeste)',
    'El Valle / Coche',
    'Catia / Sucre',
    'El Paraíso / Montalbán',
    'La Candelaria / San Bernardino',
    'Otra ciudad...'
  ],
  Falcón: ['Coro', 'Punto Fijo', 'Tucacas', 'Dabajuro', 'Chichiriviche', 'Otra ciudad...'],
  Guárico: [
    'San Juan de los Morros',
    'Calabozo',
    'Valle de la Pascua',
    'Zaraza',
    'Altagracia de Orituco',
    'Otra ciudad...'
  ],
  'La Guaira (Vargas)': [
    'La Guaira',
    'Maiquetía',
    'Catia La Mar',
    'Macuto',
    'Caraballeda',
    'Naiguatá',
    'Otra ciudad...'
  ],
  Lara: ['Barquisimeto', 'Cabudare', 'Carora', 'El Tocuyo', 'Quíbor', 'Otra ciudad...'],
  Mérida: ['Mérida', 'El Vigía', 'Ejido', 'Tovar', 'Mucuchíes', 'Otra ciudad...'],
  Miranda: [
    'Chacao',
    'Baruta',
    'El Hatillo',
    'Sucre (Petare / Los Dos Caminos)',
    'Los Teques',
    'Guarenas',
    'Guatire',
    'San Antonio de los Altos',
    'Charallave',
    'Ocumare del Tuy',
    'Higuerote',
    'Otra ciudad...'
  ],
  Monagas: ['Maturín', 'Punta de Mata', 'Caripito', 'Temblador', 'Otra ciudad...'],
  'Nueva Esparta': [
    'Porlamar',
    'Pampatar',
    'La Asunción',
    'Juan Griego',
    'San Juan Bautista',
    'Otra ciudad...'
  ],
  Portuguesa: ['Acarigua', 'Araure', 'Guanare', 'Turén', 'Otra ciudad...'],
  Sucre: ['Cumaná', 'Carúpano', 'Güiria', 'Cumanacoa', 'Otra ciudad...'],
  Táchira: [
    'San Cristóbal',
    'Táriba',
    'Rubio',
    'San Antonio del Táchira',
    'La Fría',
    'La Grita',
    'Otra ciudad...'
  ],
  Trujillo: ['Valera', 'Trujillo', 'Boconó', 'Sabana de Mendoza', 'Otra ciudad...'],
  Yaracuy: ['San Felipe', 'Yaritagua', 'Chivacoa', 'Nirgua', 'Otra ciudad...'],
  Zulia: [
    'Maracaibo',
    'San Francisco',
    'Cabimas',
    'Ciudad Ojeda',
    'Machiques',
    'Santa Bárbara del Zulia',
    'Otra ciudad...'
  ]
};

let selectedOfferId =
  Object.values(AMDA_CONFIG.offers).find((offer) => offer.default)?.id || 'pack2';
let orderBumpSelected = false;
let checkoutInitiated = false;

/**
 * Inicializa Meta Pixel de forma segura solo si metaPixelId tiene un valor válido.
 */
function initMetaPixel() {
  const pixelId = (AMDA_CONFIG.metaPixelId || '').trim();
  if (!pixelId) return;

  if (!window.fbq) {
    (function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = '2.0';
      n.queue = [];
      t = b.createElement(e);
      t.async = true;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
  }

  window.fbq('init', pixelId);
  trackPixelEvent('PageView');
  trackPixelEvent('ViewContent', {
    content_name: AMDA_CONFIG.productName,
    content_type: 'product',
    value: AMDA_CONFIG.offers[selectedOfferId].price,
    currency: 'USD'
  });
}

/**
 * Envía un evento al Pixel de Meta sin lanzar errores si no está configurado.
 */
function trackPixelEvent(eventName, params = {}) {
  try {
    if (typeof window.fbq === 'function' && (AMDA_CONFIG.metaPixelId || '').trim()) {
      window.fbq('track', eventName, params);
    }
  } catch (err) {
    // Silencioso: no bloquear el flujo de compra por bloqueadores de anuncios.
  }
}

/**
 * Devuelve el cálculo actual de pack seleccionado, order bump y totales.
 */
function getOrderTotals() {
  const offer = AMDA_CONFIG.offers[selectedOfferId];
  const bump = AMDA_CONFIG.orderBump;
  const bumpActive = Boolean(bump?.enabled && orderBumpSelected);
  const totalQty = offer.qty + (bumpActive ? bump.qty : 0);
  const totalPrice = offer.price + (bumpActive ? bump.price : 0);

  return {
    offer,
    bump,
    bumpActive,
    totalQty,
    totalPrice
  };
}

/**
 * Sincroniza tarjetas de pack, resumen de pack seleccionado, order bump y botones.
 */
function updatePricingUI() {
  const { offer, bumpActive, totalPrice } = getOrderTotals();

  const cards = Array.from(document.querySelectorAll('.bundle-card'));
  cards.forEach((card) => {
    const isSelected = card.dataset.offerId === selectedOfferId;
    card.classList.toggle('is-selected', isSelected);
    const radio = card.querySelector('input[type="radio"]');
    if (radio) radio.checked = isSelected;
  });

  const bumpCard = document.querySelector('.order-bump-card');
  const bumpCheck = document.getElementById('order-bump-check');
  if (bumpCard) bumpCard.classList.toggle('is-selected', bumpActive);
  if (bumpCheck) bumpCheck.checked = bumpActive;

  const packLabel = document.getElementById('selected-pack-label');
  const packPrice = document.getElementById('selected-pack-price');
  const submitBtnPrice = document.getElementById('submit-btn-price');
  const stickyPrice = document.getElementById('sticky-cta-price');

  if (packLabel) {
    packLabel.textContent = bumpActive ? `${offer.title} + 1 Unidad Extra` : offer.title;
  }
  if (packPrice) {
    packPrice.textContent = `$${totalPrice} USD`;
  }
  if (submitBtnPrice) {
    submitBtnPrice.textContent = `$${totalPrice} USD`;
  }
  if (stickyPrice) {
    stickyPrice.textContent = `Desde $${AMDA_CONFIG.offers.pack1.price} · Pack 2x $${AMDA_CONFIG.offers.pack2.price}`;
  }
}

/**
 * Rellena el selector de los 24 estados y actualiza ciudades dinámicamente.
 */
function initLocationSelectors() {
  const stateSelect = document.getElementById('estado');
  const citySelect = document.getElementById('ciudad');
  const otherCityGroup = document.getElementById('ciudad-otra-group');
  const otherCityInput = document.getElementById('ciudad-otra');
  if (!stateSelect || !citySelect) return;

  Object.keys(VENEZUELA_LOCATIONS).forEach((stateName) => {
    const option = document.createElement('option');
    option.value = stateName;
    option.textContent = stateName;
    stateSelect.appendChild(option);
  });

  const toggleOtherCity = () => {
    const isOther = citySelect.value === 'Otra ciudad...';
    if (otherCityGroup) {
      otherCityGroup.hidden = !isOther;
    }
    if (!isOther && otherCityInput) {
      otherCityInput.value = '';
      setFieldError('ciudad-otra', '');
    }
  };

  stateSelect.addEventListener('change', () => {
    const selectedState = stateSelect.value;
    const cities = VENEZUELA_LOCATIONS[selectedState] || [];

    citySelect.innerHTML = '<option value="">-- Elige tu Ciudad --</option>';
    cities.forEach((cityName) => {
      const option = document.createElement('option');
      option.value = cityName;
      option.textContent = cityName;
      citySelect.appendChild(option);
    });

    citySelect.disabled = cities.length === 0;
    setFieldError('ciudad', '');
    toggleOtherCity();
  });

  citySelect.addEventListener('change', () => {
    setFieldError('ciudad', '');
    toggleOtherCity();
  });
}

/**
 * Sincroniza textos dinámicos dependientes de la configuración (sobres por empaque, etc.).
 */
function syncConfigCopy() {
  const servingsNodes = document.querySelectorAll('[data-servings-pack]');
  servingsNodes.forEach((node) => {
    node.textContent = String(AMDA_CONFIG.servingsPerPack);
  });
}

/**
 * Controla la galería interactiva del producto en el Hero.
 */
function initGallery() {
  const mainImage = document.getElementById('gallery-main-image');
  const thumbs = Array.from(document.querySelectorAll('.gallery-thumb'));
  if (!mainImage || thumbs.length === 0) return;

  const swapImage = (thumb) => {
    const nextSrc = thumb.dataset.src;
    const nextAlt = thumb.dataset.alt || mainImage.alt;
    if (!nextSrc) return;

    mainImage.src = nextSrc;
    mainImage.alt = nextAlt;

    thumbs.forEach((item) => {
      const active = item === thumb;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  };

  mainImage.addEventListener('error', () => {
    mainImage.classList.add('is-fallback');
  });

  thumbs.forEach((thumb) => {
    const img = thumb.querySelector('img');
    if (img) {
      img.addEventListener('error', () => {
        thumb.classList.add('is-fallback');
      });
    }
    thumb.addEventListener('click', () => swapImage(thumb));
  });
}

/**
 * Inicializa el selector de packs y el Order Bump opcional.
 */
function initBundleSelector() {
  const cards = Array.from(document.querySelectorAll('.bundle-card'));
  const bumpCheck = document.getElementById('order-bump-check');

  cards.forEach((card) => {
    card.addEventListener('click', () => {
      if (card.dataset.offerId && AMDA_CONFIG.offers[card.dataset.offerId]) {
        selectedOfferId = card.dataset.offerId;
        updatePricingUI();
      }
    });
    const radio = card.querySelector('input[type="radio"]');
    if (radio) {
      radio.addEventListener('change', () => {
        if (radio.checked && card.dataset.offerId && AMDA_CONFIG.offers[card.dataset.offerId]) {
          selectedOfferId = card.dataset.offerId;
          updatePricingUI();
        }
      });
    }
  });

  if (bumpCheck) {
    bumpCheck.addEventListener('change', () => {
      orderBumpSelected = bumpCheck.checked;
      updatePricingUI();
    });
  }

  updatePricingUI();
}

/**
 * Inicializa las pastillas de selección del método de pago al recibir.
 */
function initPaymentSelector() {
  const options = Array.from(document.querySelectorAll('.payment-option'));
  if (options.length === 0) return;

  const syncPaymentStyles = () => {
    options.forEach((option) => {
      const radio = option.querySelector('input[type="radio"]');
      option.classList.toggle('is-selected', Boolean(radio?.checked));
    });
  };

  options.forEach((option) => {
    const radio = option.querySelector('input[type="radio"]');
    if (radio) {
      radio.addEventListener('change', syncPaymentStyles);
    }
  });

  syncPaymentStyles();
}

/**
 * Muestra u oculta el mensaje de error debajo de un campo del formulario.
 */
function setFieldError(fieldId, message) {
  const input = document.getElementById(fieldId);
  const errorEl = document.getElementById(`error-${fieldId}`);
  if (input) {
    input.classList.toggle('has-error', Boolean(message));
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
  }
  if (errorEl) {
    errorEl.textContent = message || '';
  }
}

/**
 * Valida los datos del pedido contra entrega antes de abrir WhatsApp.
 */
function validateOrderForm(form) {
  const nombre = (form.nombre.value || '').trim();
  const telefono = (form.telefono.value || '').trim();
  const cedula = (form.cedula.value || '').trim();
  const estado = (form.estado.value || '').trim();
  const ciudadRaw = (form.ciudad.value || '').trim();
  const ciudadOtra = (form['ciudad-otra']?.value || '').trim();
  const modalidad = (form.modalidad.value || '').trim();
  const direccion = (form.direccion.value || '').trim();
  const metodoPago =
    form.querySelector('input[name="metodoPago"]:checked')?.value || 'Pago Móvil (BCV)';

  let firstInvalid = null;
  const markError = (id, msg) => {
    setFieldError(id, msg);
    if (msg && !firstInvalid) {
      firstInvalid = document.getElementById(id);
    }
  };

  markError('nombre', nombre.length >= 3 ? '' : 'Ingresa tu nombre y apellido.');

  const phoneDigits = telefono.replace(/\D/g, '');
  const isValidPhone = phoneDigits.length >= 10 && phoneDigits.length <= 15;
  markError(
    'telefono',
    isValidPhone ? '' : 'Ingresa un WhatsApp válido (ej. 0412-1234567 o +58 412...).'
  );

  const cedulaDigits = cedula.replace(/\D/g, '');
  const isValidCedula =
    /^[VEJPGvejpg]?-?\d[\d.]{5,11}$/.test(cedula) ||
    (cedulaDigits.length >= 6 && cedulaDigits.length <= 10);
  markError(
    'cedula',
    isValidCedula ? '' : 'Ingresa tu cédula (requisito para el envío, ej. V-18.500.234).'
  );

  markError('estado', estado ? '' : 'Selecciona tu estado.');
  markError('ciudad', ciudadRaw ? '' : 'Elige tu ciudad.');

  const isOtherCity = ciudadRaw === 'Otra ciudad...';
  if (isOtherCity) {
    markError('ciudad-otra', ciudadOtra.length >= 2 ? '' : 'Escribe el nombre de tu ciudad.');
  } else {
    setFieldError('ciudad-otra', '');
  }

  markError('modalidad', modalidad ? '' : 'Selecciona tu agencia de retiro (MRW, Zoom o Tealca).');
  markError(
    'direccion',
    direccion.length >= 8
      ? ''
      : 'Indica el nombre o dirección de la agencia MRW, Zoom o Tealca donde retirarás.'
  );

  if (firstInvalid) {
    firstInvalid.focus();
    return null;
  }

  const ciudad = isOtherCity ? ciudadOtra : ciudadRaw;
  const totals = getOrderTotals();

  return {
    nombre,
    telefono,
    cedula,
    estado,
    ciudad,
    modalidad,
    direccion,
    metodoPago,
    ...totals
  };
}

/**
 * Construye la URL oficial de WhatsApp con el mensaje estructurado del pedido.
 */
function buildWhatsAppUrl(orderData) {
  const { offer, bump, bumpActive, totalQty, totalPrice } = orderData;
  const lines = [
    `Hola *${AMDA_CONFIG.storeName}*, quiero confirmar mi pedido *Pago Contra Entrega* 👇`,
    '',
    `🛍️ *Producto:* ${AMDA_CONFIG.productName}`,
    `📦 *Pack seleccionado:* ${offer.title}`,
    ...(bumpActive ? [`➕ *Extra agregado:* ${bump.title} (+$${bump.price} USD)`] : []),
    `🔢 *Cantidad total:* ${totalQty} ${totalQty === 1 ? 'unidad' : 'unidades'}`,
    `💵 *Total a pagar al recibir:* $${totalPrice} USD (Envío gratis)`,
    `💳 *Método de pago al recibir:* ${orderData.metodoPago}`,
    '',
    '📋 *Mis datos de envío:*',
    `• *Nombre:* ${orderData.nombre}`,
    `• *Cédula:* ${orderData.cedula}`,
    `• *WhatsApp / Teléfono:* ${orderData.telefono}`,
    `• *Estado:* ${orderData.estado}`,
    `• *Ciudad:* ${orderData.ciudad}`,
    `• *Agencia de retiro:* ${orderData.modalidad}`,
    `• *Sucursal / Referencia:* ${orderData.direccion}`,
    '',
    'Quedo atento/a a la confirmación para despachar mi paquete. ✅'
  ];

  const encodedMessage = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${AMDA_CONFIG.whatsappNumber}?text=${encodedMessage}`;
}

/**
 * Inicializa el formulario de pedido contra entrega y la conexión a WhatsApp.
 */
function initOrderForm() {
  const form = document.getElementById('cod-order-form');
  const confirmBox = document.getElementById('order-confirmation');
  const fallbackLink = document.getElementById('wa-fallback-link');
  const confirmSummary = document.getElementById('confirm-summary-text');

  if (!form) return;

  const fireInitiateCheckoutOnce = () => {
    if (checkoutInitiated) return;
    checkoutInitiated = true;
    const { totalQty, totalPrice } = getOrderTotals();
    trackPixelEvent('InitiateCheckout', {
      content_name: AMDA_CONFIG.productName,
      num_items: totalQty,
      value: totalPrice,
      currency: 'USD'
    });
  };

  ['nombre', 'telefono', 'cedula', 'estado', 'ciudad', 'ciudad-otra', 'modalidad', 'direccion'].forEach(
    (id) => {
      const field = document.getElementById(id);
      if (!field) return;
      field.addEventListener('focus', fireInitiateCheckoutOnce, { once: true });
      field.addEventListener('input', () => setFieldError(id, ''));
      field.addEventListener('change', () => setFieldError(id, ''));
    }
  );

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const orderData = validateOrderForm(form);
    if (!orderData) return;

    const waUrl = buildWhatsAppUrl(orderData);

    trackPixelEvent('Lead', {
      content_name: AMDA_CONFIG.productName,
      value: orderData.totalPrice,
      currency: 'USD'
    });
    trackPixelEvent('Purchase', {
      content_name: AMDA_CONFIG.productName,
      content_type: 'product',
      num_items: orderData.totalQty,
      value: orderData.totalPrice,
      currency: 'USD'
    });

    if (fallbackLink) {
      fallbackLink.href = waUrl;
    }
    if (confirmSummary) {
      const packText = orderData.bumpActive
        ? `${orderData.offer.title} + 1 Unidad Extra`
        : orderData.offer.title;
      confirmSummary.textContent = `${packText} ($${orderData.totalPrice} USD · ${orderData.metodoPago}) para ${orderData.nombre} (CI: ${orderData.cedula}) en ${orderData.ciudad}, ${orderData.estado}.`;
    }
    if (confirmBox) {
      confirmBox.hidden = false;
      confirmBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    window.open(waUrl, '_blank', 'noopener');
  });
}

/**
 * Inicializa el acordeón accesible de Preguntas Frecuentes.
 */
function initFaq() {
  const buttons = Array.from(document.querySelectorAll('.faq-question'));
  if (buttons.length === 0) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const panelId = btn.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;

      buttons.forEach((otherBtn) => {
        if (otherBtn !== btn) {
          otherBtn.setAttribute('aria-expanded', 'false');
          const otherId = otherBtn.getAttribute('aria-controls');
          const otherPanel = otherId ? document.getElementById(otherId) : null;
          if (otherPanel) otherPanel.hidden = true;
        }
      });

      btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      if (panel) panel.hidden = expanded;
    });
  });
}

/**
 * Muestra la barra fija móvil después del Hero y la oculta cuando el formulario está visible.
 */
function initStickyCta() {
  const stickyBar = document.getElementById('sticky-cta');
  const hero = document.getElementById('hero');
  const orderSection = document.getElementById('pedir');
  if (!stickyBar || !hero || !orderSection || !('IntersectionObserver' in window)) return;

  let heroOutOfView = false;
  let formInView = false;

  const updateVisibility = () => {
    const shouldShow = heroOutOfView && !formInView;
    stickyBar.classList.toggle('is-visible', shouldShow);
    stickyBar.setAttribute('aria-hidden', shouldShow ? 'false' : 'true');
  };

  const heroObserver = new IntersectionObserver(
    (entries) => {
      heroOutOfView = !entries[0].isIntersecting;
      updateVisibility();
    },
    { threshold: 0.1 }
  );

  const formObserver = new IntersectionObserver(
    (entries) => {
      formInView = entries[0].isIntersecting;
      updateVisibility();
    },
    { threshold: 0.08 }
  );

  heroObserver.observe(hero);
  formObserver.observe(orderSection);
}

document.addEventListener('DOMContentLoaded', () => {
  initLocationSelectors();
  syncConfigCopy();
  initGallery();
  initBundleSelector();
  initPaymentSelector();
  initOrderForm();
  initFaq();
  initStickyCta();
  initMetaPixel();
});
