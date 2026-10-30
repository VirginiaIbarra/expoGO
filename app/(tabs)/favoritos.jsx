import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import FavoritosList from '../../components/FavoritosList';
import { colors, serif } from '../../constants/theme';
import { useFavoritos } from '../../context/FavoritosContext';

export default function Favoritos() {
  const insets = useSafeAreaInsets();
  const { favoritos, reordenarFavoritos, eliminarFavorito } = useFavoritos();

  // Mientras se arrastra una fila, se bloquea el scroll de la pantalla.
  const [arrastrando, setArrastrando] = useState(false);

  return (
    <ScrollView
      style={styles.screen}
      scrollEnabled={!arrastrando}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 12 }]}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.eyebrow}>♥  MIS DEVOCIONES</Text>
      <Text style={styles.title}>Favoritos</Text>

      {favoritos.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyIcon}>🕯️</Text>
          <Text style={styles.emptyTitle}>Aún no hay favoritos</Text>
          <Text style={styles.emptyText}>
            Tocá el corazón en un artículo de la tienda para guardarlo acá.
          </Text>
        </View>
      ) : (
        <>
          <Text style={styles.hint}>
            Arrastrá ≡ para ordenar · deslizá hacia la izquierda para quitar.
          </Text>

          <FavoritosList
            data={favoritos}
            onReorder={reordenarFavoritos}
            onDelete={eliminarFavorito}
            onDragChange={setArrastrando}
          />
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.cream,
  },

  content: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },

  eyebrow: {
    color: colors.gold,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.6,
  },

  title: {
    color: colors.burgundy,
    fontFamily: serif,
    fontSize: 36,
    fontWeight: '700',
    marginTop: 2,
    marginBottom: 8,
  },

  hint: {
    color: colors.muted,
    fontSize: 14,
    marginBottom: 16,
  },

  emptyBox: {
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 20,
  },

  emptyIcon: {
    fontSize: 56,
    marginBottom: 12,
  },

  emptyTitle: {
    color: colors.ink,
    fontFamily: serif,
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 8,
  },

  emptyText: {
    color: colors.muted,
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 23,
  },
});