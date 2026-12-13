/**
 * Web-only stand-in for expo-secure-store, which has no browser implementation.
 * Used for previewing and screenshotting the app on a PC (see metro.config.js).
 * Android and iOS never load this file.
 *
 * localStorage is not secure storage: do not ship a web build that relies on it.
 */

export async function getItemAsync(key) {
  return window.localStorage.getItem(key);
}

export async function setItemAsync(key, value) {
  window.localStorage.setItem(key, value);
}

export async function deleteItemAsync(key) {
  window.localStorage.removeItem(key);
}
