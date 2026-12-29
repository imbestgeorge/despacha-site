const id = import.meta.env.PUBLIC_CHROME_EXTENSION_ID?.trim();
if (id && !/^[a-p]{32}$/.test(id)) {
  throw new Error('PUBLIC_CHROME_EXTENSION_ID must be the 32-letter Chrome Web Store item ID.');
}

export const storeUrl = id
  ? `https://chromewebstore.google.com/detail/${id}`
  : 'https://chromewebstore.google.com/search/Despacha?hl=pt-PT';
export const storeReady = Boolean(id);
export const proPrice = '3,65 €';
export const contact = import.meta.env.PUBLIC_SUPPORT_EMAIL?.trim();
if (contact && !/^[^\s@?#&]+@[^\s@?#&]+\.[^\s@?#&]+$/.test(contact)) {
  throw new Error('PUBLIC_SUPPORT_EMAIL must be a single email address.');
}
export const contactUrl = contact ? 'mailto:' + contact : '/termos/#apoio';
export const updated = '29 de dezembro de 2026';
