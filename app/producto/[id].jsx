import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import ProductArt from '../../components/ProductArt';
import { colors, serif } from '../../constants/theme';
import { useCarrito } from '../../context/CarritoContext';
import { useFavoritos } from '../../context/FavoritosContext';
import { useProduct } from '../../hooks/useProducts';

export default function ProductDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { favoritos, esFavorito, toggleFavorito } = useFavoritos();
  const { agregarAlCarrito } = useCarrito();
  const { producto: delCatalogo, loading } = useProduct(id);

  // Si el catálogo no responde, usamos el producto guardado en favoritos.
  const producto = delCatalogo ?? favoritos.find((p) => p.id === Number(id));

  if (!producto) {
    return (
      <View style={[styles.center, { paddingTop: insets.top }]}>
        {loading ? (
          <ActivityIndicator size="large" color={colors.burgundy} />
        ) : (
          <>
            <Text style={styles.errorTitle}>Artículo no encontrado</Text>
            <Pressable style={styles.back} onPress={() => router.back()}>
              <Text style={styles.backArrow}>‹</Text>
              <Text style={styles.backText}>Volver</Text>
            </Pressable>
          </>
        )}
      </View>
    );
  }

  const favorito = esFavorito(producto.id);

  const comprar = () => {
    try {
      agregarAlCarrito(producto);
      Alert.alert('¡Listo!', 'Producto agregado al carrito');
    } catch (e) {
      Alert.alert('Error', 'No se pudo agregar al carrito');
    }
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[styles.container, { paddingTop: insets.top + 8 }]}
      showsVerticalScrollIndicator={false}
    >
      <Pressable style={styles.back} onPress={() => router.back()}>
        <Text style={styles.backArrow}>‹</Text>
        <Text style={styles.backText}>Volver</Text>
      </Pressable>

      <View style={styles.artBox}>
        <ProductArt emoji={producto.emoji} tono={producto.tono} size={240} />
      </View>

      <View style={styles.info}>
        <Text style={styles.category}>{producto.categoria}</Text>

        <Text style={styles.name}>{producto.nombre}</Text>

        <Text style={styles.price}>
          $ {producto.precio.toLocaleString('es-AR')}
        </Text>

        <Pressable style={styles.buyButton} onPress={comprar}>
          <Text style={styles.buyButtonText}>🛒  Comprar</Text>
        </Pressable>

        <Pressable
          style={[styles.favButton, favorito && styles.favButtonActive]}
          onPress={() => toggleFavorito(producto)}
        >
          <Text
            style={[styles.favButtonText, favorito && styles.favButtonTextActive]}
          >
            {favorito ? '♥  Quitar de favoritos' : '♡  Agregar a favoritos'}
          </Text>
        </Pressable>

        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerCross}>✝</Text>
          <View style={styles.dividerLine} />
        </View>

        <Text style={styles.descriptionTitle}>Descripción</Text>

        <Text style={styles.description}>{producto.descripcion}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.cream,
  },

  container: {
    padding: 20,
    paddingBottom: 40,
  },

  back: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    alignSelf: 'flex-start',
  },

  backArrow: {
    fontSize: 36,
    lineHeight: 34,
    color: colors.burgundy,
    marginRight: 4,
  },

  backText: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.burgundy,
  },

  artBox: {
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: 26,
    backgroundColor: colors.parchment,
    borderWidth: 1,
    borderColor: colors.border,
  },

  info: {
    paddingTop: 22,
  },

  category: {
    color: colors.gold,
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1.4,
  },

  name: {
    color: colors.burgundy,
    fontFamily: serif,
    fontSize: 32,
    fontWeight: '700',
    marginTop: 6,
  },

  price: {
    color: colors.ink,
    fontSize: 26,
    fontWeight: '800',
    marginTop: 10,
  },

  buyButton: {
    marginTop: 20,
    backgroundColor: colors.burgundy,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },

  buyButtonText: {
    color: colors.goldLight,
    fontSize: 16,
    fontWeight: '800',
  },

  favButton: {
    marginTop: 12,
    borderWidth: 1.5,
    borderColor: colors.burgundy,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },

  favButtonActive: {
    backgroundColor: colors.burgundy,
  },

  favButtonText: {
    color: colors.burgundy,
    fontSize: 16,
    fontWeight: '800',
  },

  favButtonTextActive: {
    color: colors.goldLight,
  },

  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginVertical: 26,
  },

  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },

  dividerCross: {
    color: colors.gold,
    fontSize: 20,
  },

  descriptionTitle: {
    color: colors.ink,
    fontFamily: serif,
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 8,
  },

  description: {
    color: colors.muted,
    fontSize: 17,
    lineHeight: 27,
  },

  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: colors.cream,
  },

  errorTitle: {
    fontFamily: serif,
    fontSize: 22,
    fontWeight: '700',
    color: colors.ink,
    marginBottom: 16,
  },
});