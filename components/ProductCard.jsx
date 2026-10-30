import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, serif, shadow } from '../constants/theme';
import { useFavoritos } from '../context/FavoritosContext';
import ProductArt from './ProductArt';

export default function ProductCard(producto) {
  const { id, nombre, precio, categoria, emoji, tono } = producto;
  const router = useRouter();
  const { esFavorito, toggleFavorito } = useFavoritos();
  const favorito = esFavorito(id);

  const abrirDetalle = () => {
    router.push({
      pathname: '/producto/[id]',
      params: { id: String(id) },
    });
  };

  return (
    <Pressable
      testID={`product-${id}`}
      onPress={abrirDetalle}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <ProductArt emoji={emoji} tono={tono} size={92} />

      <View style={styles.info}>
        <Text style={styles.category}>{categoria}</Text>

        <Text style={styles.name} numberOfLines={2}>
          {nombre}
        </Text>

        <Text style={styles.price}>$ {precio.toLocaleString('es-AR')}</Text>
      </View>

      <Pressable
        testID={`fav-${id}`}
        hitSlop={12}
        onPress={() => toggleFavorito(producto)}
        style={[styles.heart, favorito && styles.heartActive]}
      >
        <Text style={[styles.heartText, favorito && styles.heartTextActive]}>
          {favorito ? '♥' : '♡'}
        </Text>
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: colors.card,
    borderRadius: 18,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow,
  },

  pressed: {
    opacity: 0.88,
    transform: [{ scale: 0.99 }],
  },

  info: {
    flex: 1,
  },

  category: {
    color: colors.gold,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },

  name: {
    color: colors.ink,
    fontFamily: serif,
    fontSize: 18,
    fontWeight: '700',
    marginTop: 4,
  },

  price: {
    color: colors.burgundy,
    fontSize: 16,
    fontWeight: '800',
    marginTop: 8,
  },

  heart: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.parchment,
    alignSelf: 'flex-start',
  },

  heartActive: {
    backgroundColor: colors.burgundy,
  },

  heartText: {
    fontSize: 22,
    lineHeight: 26,
    color: colors.burgundy,
  },

  heartTextActive: {
    color: colors.goldLight,
  },
});