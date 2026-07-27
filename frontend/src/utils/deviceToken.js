const DEVICE_TOKEN_KEY = 'support_device_token';
const DEVICE_TOKEN_EXPIRY_KEY = 'support_device_token_expiry';

export function getDeviceToken() {
  const token = localStorage.getItem(DEVICE_TOKEN_KEY);
  const expiry = localStorage.getItem(DEVICE_TOKEN_EXPIRY_KEY);

  if (!token || !expiry) {
    return generateAndSaveDeviceToken();
  }

  if (Date.now() > parseInt(expiry, 10)) {
    return generateAndSaveDeviceToken();
  }

  return token;
}

export function generateAndSaveDeviceToken(daysValid = 30) {
  const randomStr = Math.random().toString(36).substring(2, 11) + Date.now().toString(36);
  const newTok = `dev_${randomStr}`;
  const expiryTime = Date.now() + daysValid * 24 * 60 * 60 * 1000;

  localStorage.setItem(DEVICE_TOKEN_KEY, newTok);
  localStorage.setItem(DEVICE_TOKEN_EXPIRY_KEY, expiryTime.toString());

  return newTok;
}

export function setCustomDeviceToken(customToken, daysValid = 30) {
  if (!customToken || !customToken.trim()) return getDeviceToken();

  const formatted = customToken.trim();
  const expiryTime = Date.now() + daysValid * 24 * 60 * 60 * 1000;

  localStorage.setItem(DEVICE_TOKEN_KEY, formatted);
  localStorage.setItem(DEVICE_TOKEN_EXPIRY_KEY, expiryTime.toString());

  return formatted;
}

export function getDeviceTokenExpiryInfo() {
  const expiry = localStorage.getItem(DEVICE_TOKEN_EXPIRY_KEY);
  if (!expiry) return 'No active token';

  const remainingMs = parseInt(expiry, 10) - Date.now();
  if (remainingMs <= 0) return 'Expired';

  const days = Math.floor(remainingMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((remainingMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

  if (days > 0) return `${days}d ${hours}h remaining`;
  return `${hours}h remaining`;
}
