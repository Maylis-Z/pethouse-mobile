// Apps Script Web app URL (it ends with /exec)
export const SHEET_URL =
 'https://script.google.com/macros/s/AKfycbxwZz-T16Ay6z7kMqnob1pf1tNCyA31TXERE7Ah6iLL3ELnqzSaWXATEGU4jIwQOSnD/exec' ;

export async function submitOrder(order) {
  if (!SHEET_URL.startsWith('https://script.google.com')) {
    throw new Error('The order sheet URL is not set yet. Add it in src/api/orders.js.');
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);

  try {
    const res = await fetch(SHEET_URL, {
      method: 'POST',
      // text/plain avoids a CORS preflight, which Apps Script doesn't support
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(order),
      signal: controller.signal,
    });

    let result = null;
    try {
      result = await res.json();
    } catch (e) { }

    if (!res.ok || (result && result.ok === false)) {
      throw new Error(
        result?.error
          ? 'Order could not be saved: ' + result.error
          : 'Your order could not be saved. Please try again.'
      );
    }
  } catch (e) {
    if (e.name === 'AbortError') {
      throw new Error('The request took too long. Check your connection and try again.');
    }
    if (e instanceof TypeError) {
      throw new Error('Cannot reach the order service. Check your internet connection.');
    }
    throw e;
  } finally {
    clearTimeout(timer);
  }
}