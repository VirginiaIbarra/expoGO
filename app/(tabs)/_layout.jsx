import { Tabs } from 'expo-router';
import { Text } from 'react-native';

import { colors } from '../../constants/theme';
import { useCarrito } from '../../context/CarritoContext';
import { useFavoritos } from '../../context/FavoritosContext';

const icono = (glyph) =>
  function TabIcon({ color }) {
    return <Text style={{ fontSize: 22, color }}>{glyph}</Text>;
  };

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