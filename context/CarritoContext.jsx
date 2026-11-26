import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

const STORAGE_KEY = '@santuario/carrito';

const CarritoContext = createContext(null);

export function CarritoProvider({ children }) {
  const [items, setItems] = useState([]);
  const [cargado, setCargado] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const guardado = await AsyncStorage.getItem(STORAGE_KEY);
        if (guardado) setItems(JSON.parse(guardado));
      } catch (e) {
        setError('No se pudo cargar el carrito.');
      } finally {
        setCargado(true);
      }
    })();
  }, []);

  useEffect(() => {
    if (!cargado) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items)).catch(() =>
      setError('No se pudo guardar el carrito.')
    );
  }, [items, cargado]);

  const agregarAlCarrito = useCallback((producto) => {
    setItems((prev) =>
      prev.some((p) => p.id === producto.id)
        ? prev.map((p) =>
            p.id === producto.id ? { ...p, cantidad: p.cantidad + 1 } : p
          )
        : [...prev, { ...producto, cantidad: 1 }]
    );
  }, []);

  const cambiarCantidad = useCallback((id, delta) => {
    setItems((prev) =>
      prev
        .map((p) => (p.id === id ? { ...p, cantidad: p.cantidad + delta } : p))
        .filter((p) => p.cantidad > 0)
    );
  }, []);

  const vaciarCarrito = useCallback(() => setItems([]), []);

  const total = items.reduce((acc, p) => acc + p.precio * p.cantidad, 0);
  const cantidadTotal = items.reduce((acc, p) => acc + p.cantidad, 0);

  const value = useMemo(
    () => ({
      items,
      cargado,
      error,
      total,
      cantidadTotal,
      agregarAlCarrito,
      cambiarCantidad,
      vaciarCarrito,
    }),
    [items, cargado, error, total, cantidadTotal, agregarAlCarrito, cambiarCantidad, vaciarCarrito]
  );

  return (
    <CarritoContext.Provider value={value}>{children}</CarritoContext.Provider>
  );
}

export function useCarrito() {
  const ctx = useContext(CarritoContext);
  if (!ctx) throw new Error('useCarrito debe usarse dentro de <CarritoProvider>');
  return ctx;
}