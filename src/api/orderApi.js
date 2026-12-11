export async function prepareOrder(order) {
  // Точка подключения будущего POST /orders.
  await new Promise(resolve => window.setTimeout(resolve, 350));
  return {
    reference: 'PS-' + globalThis.crypto.randomUUID().slice(0, 8).toUpperCase(),
    ...order,
  };
}
