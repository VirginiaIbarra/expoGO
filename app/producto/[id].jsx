import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { products } from '../../data/products';

export default function ProductDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const producto = products.find(
    (item) => item.id === Number(id)
  );

if (!producto) {
  return (
    <View style={[styles.center, { paddingTop: insets.top }]}>
      <Text style={styles.errorTitle}>
        Producto no encontrado
      </Text>

      <Pressable
        style={styles.back}
        onPress={() => router.back()}
      >
        <Text style={styles.backArrow}>‹</Text>
        <Text style={styles.backText}>Volver</Text>
      </Pressable>
    </View>
  );
}

  return (
    <ScrollView
        style={styles.screen}
        contentContainerStyle={[
          styles.container,
          { paddingTop: insets.top + 8 },
        ]}
        showsVerticalScrollIndicator={false}
      >
      <Pressable
        style={styles.back}
        onPress={() => router.back()}
      >
        <Text style={styles.backArrow}>‹</Text>
        <Text style={styles.backText}>Volver</Text>
      </Pressable>

      <Image
        source={producto.imagen}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.info}>
        <Text style={styles.category}>
          {producto.categoria}
        </Text>

        <Text style={styles.name}>
          {producto.nombre}
        </Text>

        <Text style={styles.price}>
          $ {producto.precio.toLocaleString('es-AR')}
        </Text>

        <View style={styles.divider} />

        <Text style={styles.descriptionTitle}>
          Descripción
        </Text>

        <Text style={styles.description}>
          {producto.descripcion}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F7FBFF',
  },

  container: {
    padding: 20,
    paddingBottom: 40,
  },

  back: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    alignSelf: 'flex-start',
  },

  backArrow: {
    fontSize: 36,
    lineHeight: 32,
    color: '#102A43',
    marginRight: 4,
  },

  backText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#102A43',
  },

  image: {
    width: '100%',
    height: 320,
    borderRadius: 22,
    backgroundColor: '#E8EEF5',
  },

  info: {
    paddingTop: 22,
  },

  category: {
    color: '#0B5FFF',
    fontSize: 13,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },

  name: {
    color: '#102A43',
    fontSize: 32,
    fontWeight: '800',
    marginTop: 6,
  },

  price: {
    color: '#1357C5',
    fontSize: 25,
    fontWeight: '800',
    marginTop: 12,
  },

  divider: {
    height: 1,
    backgroundColor: '#DCE6F0',
    marginVertical: 22,
  },

  descriptionTitle: {
    color: '#102A43',
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 8,
  },

  description: {
    color: '#52667A',
    fontSize: 17,
    lineHeight: 26,
  },

  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  errorTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#102A43',
    marginBottom: 16,
  },

  backButton: {
    backgroundColor: '#0B5FFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },

  backButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});