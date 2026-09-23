import {
  FlatList,
  ImageBackground,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';

import ProductCard from '../../components/ProductCard';
import { products } from '../../data/products';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Products() {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const compact = width < 380;

  const heroHeight = Math.max(
    180,
    Math.min(300, width * 0.42)
  );

  const horizontalPadding = compact ? 16 : 24;

  const heroTitleSize = compact ? 32 : 40;

  return (
    <View style={styles.screen}>
      <FlatList
        data={products}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <ProductCard {...item} />
        )}
        contentContainerStyle={[
            styles.content,
            {
                paddingHorizontal: horizontalPadding,
                paddingTop: insets.top + 16,
            },
            ]}
        ItemSeparatorComponent={() => (
          <View style={styles.separator} />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            No hay productos disponibles.
          </Text>
        }
        ListHeaderComponent={
          <>
            <View style={styles.header}>
              <View>
                <Text style={styles.eyebrow}>MI TIENDA</Text>
                <Text style={styles.headerTitle}>Productos</Text>
              </View>

              <Text style={styles.count}>
                {products.length} artículos
              </Text>
            </View>

            <ImageBackground
                source={{
                    uri: 'https://picsum.photos/seed/mitienda/1200/700',
                }}
              resizeMode="cover"
              style={[styles.hero, { height: heroHeight }]}
              imageStyle={styles.heroImage}
            >
              <View style={styles.heroOverlay}>
                <Text
                  style={[
                    styles.heroTitle,
                    { fontSize: heroTitleSize },
                  ]}
                >
                  Elegí tu próximo favorito
                </Text>

                <Text style={styles.heroText}>
                  Diseño simple. Productos útiles.
                </Text>
              </View>
            </ImageBackground>

            <Text style={styles.sectionTitle}>
              Destacados
            </Text>
          </>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F7FBFF',
  },

  content: {
    paddingTop: 16,
    paddingBottom: 32,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  eyebrow: {
    color: '#0B5FFF',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.4,
  },

  headerTitle: {
    color: '#102A43',
    fontSize: 34,
    fontWeight: '800',
  },

  count: {
    color: '#0B5FFF',
    fontSize: 14,
    fontWeight: '700',
  },

  hero: {
    justifyContent: 'flex-end',
    marginTop: 2,
    marginBottom: 24,
    borderRadius: 20,
    overflow: 'hidden',
  },

  heroImage: {
    borderRadius: 20,
  },

  heroOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(16,42,67,0.52)',
    borderRadius: 20,
    padding: 22,
  },

  heroTitle: {
    color: '#FFF',
    fontWeight: '700',
    maxWidth: 520,
  },

  heroText: {
    color: '#EAF3FF',
    fontSize: 16,
    marginTop: 8,
  },

  sectionTitle: {
    color: '#102A43',
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 14,
  },

  separator: {
    height: 14,
  },

  empty: {
    color: '#52667A',
    fontSize: 16,
    textAlign: 'center',
    paddingVertical: 40,
  },
});