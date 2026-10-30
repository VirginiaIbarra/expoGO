import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

const STORAGE_KEY = '@santuario/usuario';

const USUARIO_INICIAL = { nombre: '', email: '', foto: null };

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [user, setUser] = useState(USUARIO_INICIAL);
  const [cargado, setCargado] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const guardado = await AsyncStorage.getItem(STORAGE_KEY);
        if (guardado) setUser({ ...USUARIO_INICIAL, ...JSON.parse(guardado) });
      } catch (e) {
        console.warn('No se pudo leer el usuario', e);
      } finally {
        setCargado(true);
      }
    })();
  }, []);

  useEffect(() => {
    if (!cargado) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(user)).catch((e) =>
      console.warn('No se pudo guardar el usuario', e)
    );
  }, [user, cargado]);

  // Actualiza solo los campos recibidos: updateUser({ foto: uri })
  const updateUser = useCallback((cambios) => {
    setUser((prev) => ({ ...prev, ...cambios }));
  }, []);

  const resetUser = useCallback(() => setUser(USUARIO_INICIAL), []);

  const value = useMemo(
    () => ({ user, cargado, updateUser, resetUser }),
    [user, cargado, updateUser, resetUser]
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error('useUser debe usarse dentro de <UserProvider>');
  return ctx;
}