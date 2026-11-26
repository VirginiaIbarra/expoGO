import { Tabs } from 'expo-router';
import { Text } from 'react-native';

import { colors } from '../../constants/theme';
import { useFavoritos } from '../../context/FavoritosContext';
import { CarritoProvider } from '../context/CarritoContext';
import { useCarrito } from '../../context/CarritoContext';

const icono = (glyph) =>
  function TabIcon({ color }) {
    return <Text style={{ fontSize: 22, color }}>{glyph}</Text>;
  };

<FavoritosProvider>
  <CarritoProvider>
    <StatusBar style="dark" />
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.cream },
      }}
    >
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="producto/[id]" />
    </Stack>
  </CarritoProvider>
</FavoritosProvider>
  
export default function TabsLayout() {
  const { favoritos } = useFavoritos();
  const { cantidadTotal } = useCarrito();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.burgundy,
        tabBarInactiveTintColor: '#A99A8E',
        tabBarLabelStyle: { fontSize: 12, fontWeight: '700' },
        tabBarStyle: {
          backgroundColor: colors.cream,
          borderTopColor: colors.border,
        },
        tabBarBadgeStyle: {
          backgroundColor: colors.gold,
          color: colors.white,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Tienda',
          tabBarLabel: 'Tienda',
          tabBarIcon: icono('✝'),
        }}
      />
      <Tabs.Screen
        name="carrito"
        options={{
          title: 'Carrito',
          tabBarLabel: 'Carrito',
          tabBarIcon: icono('🛒'),
          tabBarBadge: cantidadTotal > 0 ? cantidadTotal : undefined,
        }}
      />

      <Tabs.Screen
        name="favoritos"
        options={{
          title: 'Favoritos',
          tabBarLabel: 'Favoritos',
          tabBarIcon: icono('♥'),
          tabBarBadge: favoritos.length > 0 ? favoritos.length : undefined,
        }}
      />
      <Tabs.Screen
        name="perfil"
        options={{
          title: 'Perfil',
          tabBarLabel: 'Perfil',
          tabBarIcon: icono('☺'),
        }}
      />
    </Tabs>
  );
}