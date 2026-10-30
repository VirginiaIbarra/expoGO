import { useCallback, useEffect, useState } from 'react';

import { products as catalogoLocal } from '../data/products';

// ─────────────────────────────────────────────────────────────
// URL de tu API (o de un archivo JSON publicado, por ejemplo en GitHub raw).
// Debe devolver un array de productos con esta forma:
// { id, nombre, precio, categoria, descripcion, emoji, tono }
//
// Si la dejás vacía, el hook usa el catálogo local (data/products.js)
// simulando una pequeña demora de red.
// ─────────────────────────────────────────────────────────────
const API_URL = '';

// Cache en memoria: evita volver a pedir los datos en cada pantalla.
let cache = null;

async function pedirProductos(signal) {
  if (!API_URL) {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return catalogoLocal;
  }

  const res = await fetch(API_URL, { signal });
  if (!res.ok) throw new Error(`Error ${res.status}`);
  return res.json();
}

export function useProducts() {
  const [products, setProducts] = useState(cache ?? []);
  const [loading, setLoading] = useState(!cache);
  const [error, setError] = useState(null);

  const cargar = useCallback(async ({ signal, forzar = false } = {}) => {
    if (cache && !forzar) return;

    setLoading(true);
    setError(null);

    try {
      const data = await pedirProductos(signal);
      cache = data;
      setProducts(data);
    } catch (e) {
      if (e.name === 'AbortError') return;
      setError('No pudimos cargar los productos. Revisá tu conexión.');
      // Si nunca se pudo cargar, mostramos el catálogo local de respaldo.
      if (!cache) setProducts(catalogoLocal);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    cargar({ signal: controller.signal });
    return () => controller.abort();
  }, [cargar]);

  const refetch = useCallback(() => cargar({ forzar: true }), [cargar]);

  return { products, loading, error, refetch };
}

// Busca un producto por id usando la misma fuente.
export function useProduct(id) {
  const { products, loading, error } = useProducts();
  const producto = products.find((p) => p.id === Number(id));
  return { producto, loading, error };
}