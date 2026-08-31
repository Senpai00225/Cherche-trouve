const WHATSAPP_NUMBER = '2250172979622';

/**
 * Formats a request message for WhatsApp.
 * @param {string} description
 * @param {Array<{name: string}>} photos
 * @returns {string}
 */
function formatWhatsAppMessage(description, photos = []) {
  const photoNames = photos.length ? photos.map(p => p.name).join(', ') : 'Aucune photo jointe';
  return `🛠️ *Nouvelle demande de service*\n\n📋 *Description :* ${description}\n📸 *Photos :* ${photoNames}\n📍 *Via :* Cherche Trouve! Web\n—————————————\n_cherchetrouve.ci_`;
}

/**
 * Generates the full WhatsApp link URL.
 * @param {string} description
 * @param {Array<{name: string}>} photos
 * @returns {string}
 */
function generateWhatsAppUrl(description, photos = []) {
  const msg = formatWhatsAppMessage(description, photos);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}
