import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

const STORAGE_KEY = '@santuario/favoritos';

const FavoritosContext = createContext(null);

export function FavoritosProvider({ children }) {
  const [favoritos, setFavoritos] = useState([]);
  const [cargado, setCargado] = useState(false);

  // Cargar desde el almacenamiento local al iniciar.
  useEffect(() => {
    (async () => {
      try {
        const guardado = await AsyncStorage.getItem(STORAGE_KEY);
        if (guardado) setFavoritos(JSON.parse(guardado));
      } catch (e) {
        console.warn('No se pudieron leer los favoritos', e);
      } finally {
        setCargado(true);
      }
    })();
  }, []);

  // Guardar cada vez que cambian (recién después de haber cargado).
  useEffect(() => {
    if (!cargado) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(favoritos)).catch((e) =>
      console.warn('No se pudieron guardar los favoritos', e)
    );
  }, [favoritos, cargado]);

  const esFavorito = useCallback(
    (id) => favoritos.some((p) => p.id === id),
    [favoritos]
  );

  const toggleFavorito = useCallback((producto) => {
    setFavoritos((prev) =>
      prev.some((p) => p.id === producto.id)
        ? prev.filter((p) => p.id !== producto.id)
        : [...prev, producto]
    );
  }, []);

  const eliminarFavorito = useCallback((id) => {
    setFavoritos((prev) => prev.filter((p) => p.id !== id));
  }, []);

  // Recibe el array de ids en el nuevo orden.
  const reordenarFavoritos = useCallback((idsOrdenados) => {
    setFavoritos((prev) => {
      const porId = new Map(prev.map((p) => [p.id, p]));
      const ordenados = idsOrdenados.map((id) => porId.get(id)).filter(Boolean);
      return ordenados.length === prev.length ? ordenados : prev;
    });
  }, []);

  const value = useMemo(
    () => ({
      favoritos,
      cargado,
      esFavorito,
      toggleFavorito,
      eliminarFavorito,
      reordenarFavoritos,
    }),
    [
      favoritos,
      cargado,
      esFavorito,
      toggleFavorito,
      eliminarFavorito,
      reordenarFavoritos,
    ]
  );

  return (
    <FavoritosContext.Provider value={value}>
      {children}
    </FavoritosContext.Provider>
  );
}

export function useFavoritos() {
  const ctx = useContext(FavoritosContext);
  if (!ctx) {
    throw new Error('useFavoritos debe usarse dentro de <FavoritosProvider>');
  }
  return ctx;
}