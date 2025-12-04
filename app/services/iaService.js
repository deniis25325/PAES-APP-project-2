export async function askIA(question) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(
        'Esta es una respuesta simulada de la IA. Luego será reemplazado por mi backend real.'
      );
    }, 1000);
  });
}
