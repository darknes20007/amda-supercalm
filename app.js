/**
 * Configuración principal de la tienda AMDA.
 * Edita este bloque para actualizar precios, sobres o agregar tu Pixel de Meta Ads.
 */
const AMDA_CONFIG = {
  storeName: 'AMDA',
  productName: 'SuperCalm (Fresas con Crema)',
  whatsappNumber: '584123534275',
  // Verifica la cantidad exacta de sobres/porciones en tu ficha de Dropanas (ID 21377) y ajusta este número si cambia.
  servingsPerPack: 20,
  // Pega aquí tu ID de Meta Pixel cuando lo tengas (ej. '123456789012345'). Déjalo vacío para desactivarlo.
  metaPixelId: '',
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
  }
};

const VENEZUELA_STATES = [
  'Amazonas',
  'Anzoátegui',
  'Apure',
  'Aragua',
  'Barinas',
  'Bolívar',
  'Carabobo',
  'Cojedes',
  'Delta Amacuro',
  'Distrito Capital',
  'Falcón',
  'Guárico',
  'La Guaira',
  'Lara',
  'Mérida',
  'Miranda',
  'Monagas',
  'Nueva Esparta',
  'Portuguesa',
  'Sucre',
  'Táchira',
  'Trujillo',
  'Yaracuy',
  'Zulia'
];

let selectedOfferId =
  Object.values(AMDA_CONFIG.offers).find((offer) => offer.default)?.id || 'pack2';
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
 * Rellena el selector de los 24 estados de Venezuela.
 */
function populateStates() {
  const stateSelect = document.getElementById('estado');
  if (!stateSelect) return;

  VENEZUELA_STATES.forEach((stateName) => {
    const option = document.createElement('option');
    option.value = stateName;
    option.textContent = stateName;
    stateSelect.appendChild(option);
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
 * Renderiza y actualiza los packs de oferta, resumen en vivo y botones de compra.
 */
function initBundleSelector() {
  const cards = Array.from(document.querySelectorAll('.bundle-card'));
  if (cards.length === 0) return;

  const updateSummary = (offerId) => {
    const offer = AMDA_CONFIG.offers[offerId];
    if (!offer) return;
    selectedOfferId = offerId;

    cards.forEach((card) => {
      const isSelected = card.dataset.offerId === offerId;
      card.classList.toggle('is-selected', isSelected);
      const radio = card.querySelector('input[type="radio"]');
      if (radio) radio.checked = isSelected;
    });

    const summaryPack = document.getElementById('summary-pack');
    const summaryTotal = document.getElementById('summary-total');
    const summarySavings = document.getElementById('summary-savings');
    const submitBtnPrice = document.getElementById('submit-btn-price');
    const stickyPrice = document.getElementById('sticky-cta-price');

    if (summaryPack) summaryPack.textContent = offer.title;
    if (summaryTotal) summaryTotal.textContent = `$${offer.price} USD`;
    if (summarySavings) {
      summarySavings.textContent = `Ahorras $${offer.savings} USD · Envío incluido`;
    }
    if (submitBtnPrice) submitBtnPrice.textContent = `$${offer.price} USD`;
    if (stickyPrice) stickyPrice.textContent = `Desde $${AMDA_CONFIG.offers.pack1.price} · Pack 2x $${AMDA_CONFIG.offers.pack2.price}`;
  };

  cards.forEach((card) => {
    card.addEventListener('click', () => {
      if (card.dataset.offerId) {
        updateSummary(card.dataset.offerId);
      }
    });
    const radio = card.querySelector('input[type="radio"]');
    if (radio) {
      radio.addEventListener('change', () => {
        if (radio.checked && card.dataset.offerId) {
          updateSummary(card.dataset.offerId);
        }
      });
    }
  });

  updateSummary(selectedOfferId);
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
  const cedula = (form.cedula?.value || '').trim();
  const telefono = (form.telefono.value || '').trim();
  const estado = (form.estado.value || '').trim();
  const ciudad = (form.ciudad.value || '').trim();
  const modalidad = (form.modalidad.value || '').trim();
  const direccion = (form.direccion.value || '').trim();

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
    isValidPhone ? '' : 'Ingresa un WhatsApp válido (ej. 0412 123 4567 o +58 412...).'
  );

  markError('estado', estado ? '' : 'Selecciona tu estado.');
  markError('ciudad', ciudad.length >= 2 ? '' : 'Indica tu ciudad o municipio.');
  markError('modalidad', modalidad ? '' : 'Selecciona cómo prefieres recibir tu pedido.');
  markError(
    'direccion',
    direccion.length >= 8
      ? ''
      : 'Escribe tu dirección exacta con punto de referencia o agencia MRW/Zoom.'
  );

  if (firstInvalid) {
    firstInvalid.focus();
    return null;
  }

  return {
    nombre,
    cedula,
    telefono,
    estado,
    ciudad,
    modalidad,
    direccion,
    offer: AMDA_CONFIG.offers[selectedOfferId]
  };
}

/**
 * Construye la URL oficial de WhatsApp con el mensaje estructurado del pedido.
 */
function buildWhatsAppUrl(orderData) {
  const { offer } = orderData;
  const lines = [
    `Hola *${AMDA_CONFIG.storeName}*, quiero confirmar mi pedido *Pago Contra Entrega* 👇`,
    '',
    `🛍️ *Producto:* ${AMDA_CONFIG.productName}`,
    `📦 *Promoción elegida:* ${offer.title}`,
    `🔢 *Cantidad:* ${offer.qty} ${offer.qty === 1 ? 'unidad' : 'unidades'}`,
    `💵 *Total a pagar al recibir:* $${offer.price} USD (Envío incluido)`,
    '',
    '📋 *Mis datos de envío:*',
    `• *Nombre:* ${orderData.nombre}`,
    ...(orderData.cedula ? [`• *Cédula:* ${orderData.cedula}`] : []),
    `• *WhatsApp / Teléfono:* ${orderData.telefono}`,
    `• *Estado:* ${orderData.estado}`,
    `• *Ciudad / Municipio:* ${orderData.ciudad}`,
    `• *Modalidad:* ${orderData.modalidad}`,
    `• *Dirección o Agencia:* ${orderData.direccion}`,
    '',
    'Quedo atento/a para confirmar el despacho. ✅'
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
    const offer = AMDA_CONFIG.offers[selectedOfferId];
    trackPixelEvent('InitiateCheckout', {
      content_name: AMDA_CONFIG.productName,
      num_items: offer.qty,
      value: offer.price,
      currency: 'USD'
    });
  };

  ['nombre', 'cedula', 'telefono', 'estado', 'ciudad', 'modalidad', 'direccion'].forEach((id) => {
    const field = document.getElementById(id);
    if (!field) return;
    field.addEventListener('focus', fireInitiateCheckoutOnce, { once: true });
    field.addEventListener('input', () => setFieldError(id, ''));
    field.addEventListener('change', () => setFieldError(id, ''));
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const orderData = validateOrderForm(form);
    if (!orderData) return;

    const waUrl = buildWhatsAppUrl(orderData);

    trackPixelEvent('Lead', {
      content_name: AMDA_CONFIG.productName,
      value: orderData.offer.price,
      currency: 'USD'
    });
    trackPixelEvent('Purchase', {
      content_name: AMDA_CONFIG.productName,
      content_type: 'product',
      num_items: orderData.offer.qty,
      value: orderData.offer.price,
      currency: 'USD'
    });

    if (fallbackLink) {
      fallbackLink.href = waUrl;
    }
    if (confirmSummary) {
      confirmSummary.textContent = `${orderData.offer.title} ($${orderData.offer.price} USD contra entrega) para ${orderData.nombre} en ${orderData.ciudad}, ${orderData.estado}.`;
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
  populateStates();
  syncConfigCopy();
  initGallery();
  initBundleSelector();
  initOrderForm();
  initFaq();
  initStickyCta();
  initMetaPixel();
});
