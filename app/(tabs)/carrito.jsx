import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import ProductArt from '../../components/ProductArt';
import { colors, serif } from '../../constants/theme';
import { useCarrito } from '../../context/CarritoContext';

export default function Carrito() {
  const insets = useSafeAreaInsets();
  const { items, cargado, error, total, cambiarCantidad, vaciarCarrito } =
    useCarrito();

  const finalizar = () => {
    Alert.alert('¡Compra realizada!', `Total: $ ${total.toLocaleString('es-AR')}`);
    vaciarCarrito();
  };

  if (!cargado) {
    return (
      <View style={[styles.center, { paddingTop: insets.top }]}>
        <ActivityIndicator size="large" color={colors.burgundy} />
      </View>
    );
  }

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 12 }]}>
      <Text style={styles.title}>Carrito</Text>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <FlatList
        data={items}
        keyExtractor={(item) => String(item.id)}
        ListEmptyComponent={
          <Text style={styles.empty}>Tu carrito está vacío.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.row}>
            <ProductArt emoji={item.emoji} tono={item.tono} size={56} />
            <View style={styles.info}>
              <Text style={styles.name}>{item.nombre}</Text>
              <Text style={styles.price}>
                $ {(item.precio * item.cantidad).toLocaleString('es-AR')}
              </Text>
            </View>
            <View style={styles.qty}>
              <Pressable
                style={styles.qtyBtn}
                onPress={() => cambiarCantidad(item.id, -1)}
              >
                <Text style={styles.qtyBtnText}>−</Text>
              </Pressable>
              <Text style={styles.qtyNum}>{item.cantidad}</Text>
              <Pressable
                style={styles.qtyBtn}
                onPress={() => cambiarCantidad(item.id, 1)}
              >
                <Text style={styles.qtyBtnText}>+</Text>
              </Pressable>
            </View>
          </View>
        )}
      />

      {items.length > 0 && (
        <View style={styles.footer}>
          <Text style={styles.total}>
            Total: $ {total.toLocaleString('es-AR')}
          </Text>
          <Pressable style={styles.buyBtn} onPress={finalizar}>
            <Text style={styles.buyBtnText}>Finalizar compra</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream, paddingHorizontal: 20 },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.cream,
  },
  title: {
    color: colors.burgundy,
    fontFamily: serif,
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 14,
  },
  error: {
    color: colors.danger,
    backgroundColor: '#FBE7E4',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  empty: {
    color: colors.muted,
    fontSize: 16,
    textAlign: 'center',
    paddingVertical: 40,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
  },
  info: { flex: 1 },
  name: { color: colors.ink, fontSize: 16, fontWeight: '700' },
  price: { color: colors.muted, fontSize: 14, marginTop: 4 },
  qty: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  qtyBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.burgundy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyBtnText: { color: colors.goldLight, fontSize: 18, fontWeight: '800' },
  qtyNum: { color: colors.ink, fontSize: 16, fontWeight: '700' },
  footer: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingVertical: 14,
  },
  total: {
    color: colors.ink,
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 10,
  },
  buyBtn: {
    backgroundColor: colors.burgundy,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buyBtnText: { color: colors.goldLight, fontSize: 16, fontWeight: '800' },
});