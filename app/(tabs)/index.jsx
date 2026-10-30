import { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import ProductCard from '../../components/ProductCard';
import { colors, serif } from '../../constants/theme';
import { useProducts } from '../../hooks/useProducts';

const TODAS = 'Todos';

export default function Tienda() {
  const insets = useSafeAreaInsets();
  const { products, loading, error, refetch } = useProducts();
  const [categoria, setCategoria] = useState(TODAS);

  const categorias = useMemo(
    () => [TODAS, ...new Set(products.map((p) => p.categoria))],
    [products]
  );

  const visibles =
    categoria === TODAS
      ? products
      : products.filter((p) => p.categoria === categoria);

  return (
    <View style={styles.screen}>
      <FlatList
        data={visibles}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <ProductCard {...item} />}
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + 12 },
        ]}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={loading && products.length > 0}
            onRefresh={refetch}
            tintColor={colors.burgundy}
          />
        }
        ListEmptyComponent={
          loading ? (
            <ActivityIndicator
              size="large"
              color={colors.burgundy}
              style={styles.loader}
            />
          ) : (
            <Text style={styles.empty}>No hay artículos en esta categoría.</Text>
          )
        }
        ListHeaderComponent={
          <>
            <View style={styles.topRow}>
              <View>
                <Text style={styles.eyebrow}>✝  ARTÍCULOS CATÓLICOS</Text>
                <Text style={styles.brand}>Santuario</Text>
              </View>
              <View style={styles.countBadge}>
                <Text style={styles.countText}>{products.length}</Text>
                <Text style={styles.countLabel}>artículos</Text>
              </View>
            </View>

            <View style={styles.hero}>
              <View style={styles.heroRing} />
              <Text style={styles.heroCross}>✝</Text>
              <Text style={styles.heroVerse}>
                «Yo soy el camino, la verdad y la vida.»
              </Text>
              <Text style={styles.heroRef}>Juan 14, 6</Text>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.chips}
            >
              {categorias.map((c) => {
                const activa = c === categoria;
                return (
                  <Pressable
                    key={c}
                    onPress={() => setCategoria(c)}
                    style={[styles.chip, activa && styles.chipActive]}
                  >
                    <Text
                      style={[styles.chipText, activa && styles.chipTextActive]}
                    >
                      {c}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>

            {error ? <Text style={styles.error}>{error}</Text> : null}

            <Text style={styles.sectionTitle}>
              {categoria === TODAS ? 'Nuestro catálogo' : categoria}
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
    backgroundColor: colors.cream,
  },

  content: {
    paddingHorizontal: 20,
    paddingBottom: 32,
  },

  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },

  eyebrow: {
    color: colors.gold,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.6,
  },

  brand: {
    color: colors.burgundy,
    fontFamily: serif,
    fontSize: 38,
    fontWeight: '700',
    marginTop: 2,
  },

  countBadge: {
    alignItems: 'center',
    backgroundColor: colors.parchment,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },

  countText: {
    color: colors.burgundy,
    fontFamily: serif,
    fontSize: 20,
    fontWeight: '700',
  },

  countLabel: {
    color: colors.muted,
    fontSize: 11,
  },

  hero: {
    backgroundColor: colors.burgundy,
    borderRadius: 24,
    paddingVertical: 28,
    paddingHorizontal: 24,
    alignItems: 'center',
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: colors.gold,
    marginBottom: 20,
  },

  heroRing: {
    position: 'absolute',
    top: -70,
    width: 220,
    height: 220,
    borderRadius: 110,
    borderWidth: 1,
    borderColor: 'rgba(232,213,163,0.35)',
  },

  heroCross: {
    color: colors.goldLight,
    fontSize: 44,
    marginBottom: 10,
  },

  heroVerse: {
    color: colors.white,
    fontFamily: serif,
    fontSize: 21,
    lineHeight: 30,
    fontStyle: 'italic',
    textAlign: 'center',
  },

  heroRef: {
    color: colors.goldLight,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginTop: 12,
    textTransform: 'uppercase',
  },

  chips: {
    gap: 8,
    paddingBottom: 6,
  },

  chip: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },

  chipActive: {
    backgroundColor: colors.burgundy,
    borderColor: colors.burgundy,
  },

  chipText: {
    color: colors.burgundy,
    fontWeight: '700',
    fontSize: 14,
  },

  chipTextActive: {
    color: colors.goldLight,
  },

  sectionTitle: {
    color: colors.ink,
    fontFamily: serif,
    fontSize: 24,
    fontWeight: '700',
    marginTop: 18,
    marginBottom: 14,
  },

  separator: {
    height: 14,
  },

  loader: {
    paddingVertical: 40,
  },

  error: {
    color: colors.danger,
    backgroundColor: '#FBE7E4',
    borderRadius: 12,
    padding: 12,
    marginTop: 12,
    fontSize: 14,
  },

  empty: {
    color: colors.muted,
    fontSize: 16,
    textAlign: 'center',
    paddingVertical: 40,
  },
});