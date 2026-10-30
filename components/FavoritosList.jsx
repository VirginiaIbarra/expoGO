import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import Animated, {
  useAnimatedReaction,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { colors, serif, shadow } from '../constants/theme';
import ProductArt from './ProductArt';

// Cada fila mide ITEM_HEIGHT y entre filas hay GAP. SLOT = lo que ocupa una fila.
const ITEM_HEIGHT = 120;
const GAP = 14;
const SLOT = ITEM_HEIGHT + GAP;

const armarPosiciones = (data) => {
  const posiciones = {};
  data.forEach((p, i) => {
    posiciones[p.id] = i;
  });
  return posiciones;
};

/**
 * Lista de favoritos con:
 *  - Drag & drop: se arrastra desde el icono ≡ (Gesture Handler 3: usePanGesture).
 *  - Swipe to delete: deslizar hacia la izquierda (ReanimatedSwipeable).
 * Las filas están posicionadas de forma absoluta para poder animarlas.
 */
export default function FavoritosList({
  data,
  onReorder,
  onDelete,
  onDragChange,
}) {
  const posiciones = useSharedValue(armarPosiciones(data));
  const activeId = useSharedValue(-1);
  const swipeEnabled = useDerivedValue(() => activeId.value === -1);

  // Si se agrega/quita un favorito, recalculamos posiciones.
  const clave = data.map((p) => p.id).join(',');
  useEffect(() => {
    posiciones.value = armarPosiciones(data);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clave]);

  return (
    <View style={{ height: data.length * SLOT - GAP }}>
      {data.map((item, index) => (
        <Fila
          key={item.id}
          item={item}
          index={index}
          count={data.length}
          posiciones={posiciones}
          activeId={activeId}
          swipeEnabled={swipeEnabled}
          onReorder={onReorder}
          onDelete={onDelete}
          onDragChange={onDragChange}
        />
      ))}
    </View>
  );
}

function Fila({
  item,
  index,
  count,
  posiciones,
  activeId,
  swipeEnabled,
  onReorder,
  onDelete,
  onDragChange,
}) {
  const router = useRouter();
  const id = item.id;
  const top = useSharedValue(index * SLOT);
  const startTop = useSharedValue(0);

  // Cuando otra fila cambia mi posición, me deslizo a mi nuevo lugar.
  useAnimatedReaction(
    () => posiciones.value[id],
    (actual, previa) => {
      if (actual !== undefined && actual !== previa && activeId.value !== id) {
        top.value = withTiming(actual * SLOT, { duration: 200 });
      }
    }
  );

  const pan = usePanGesture({
    onActivate: () => {
      activeId.value = id;
      startTop.value = top.value;
      scheduleOnRN(onDragChange, true);
    },
    onUpdate: (e) => {
      if (activeId.value !== id) return;

      const max = (count - 1) * SLOT;
      const next = Math.min(Math.max(startTop.value + e.translationY, 0), max);
      top.value = next;

      const nuevaPos = Math.min(count - 1, Math.max(0, Math.round(next / SLOT)));
      const posActual = posiciones.value[id];

      if (nuevaPos !== posActual) {
        const copia = { ...posiciones.value };
        for (const key in copia) {
          if (copia[key] === nuevaPos) copia[key] = posActual;
        }
        copia[id] = nuevaPos;
        posiciones.value = copia;
      }
    },
    onFinalize: () => {
      if (activeId.value !== id) return;

      activeId.value = -1;
      top.value = withTiming(posiciones.value[id] * SLOT, { duration: 150 });

      const mapa = posiciones.value;
      const ordenados = Object.keys(mapa)
        .sort((a, b) => mapa[a] - mapa[b])
        .map(Number);

      scheduleOnRN(onReorder, ordenados);
      scheduleOnRN(onDragChange, false);
    },
  });

  const estiloFila = useAnimatedStyle(() => {
    const activa = activeId.value === id;
    return {
      top: top.value,
      zIndex: activa ? 10 : 0,
      transform: [{ scale: withTiming(activa ? 1.03 : 1, { duration: 120 }) }],
    };
  });

  const accionEliminar = () => (
    <View style={styles.deleteAction}>
      <Text style={styles.deleteText}>Eliminar</Text>
    </View>
  );

  return (
    <Animated.View style={[styles.fila, estiloFila]}>
      <Swipeable
        enabled={swipeEnabled}
        overshootRight={false}
        rightThreshold={80}
        renderRightActions={accionEliminar}
        onSwipeableOpen={() => onDelete(id)}
      >
        <View style={styles.card}>
          <Pressable
            style={styles.contenido}
            onPress={() =>
              router.push({
                pathname: '/producto/[id]',
                params: { id: String(id) },
              })
            }
          >
            <ProductArt emoji={item.emoji} tono={item.tono} size={92} />

            <View style={styles.info}>
              <Text style={styles.category}>{item.categoria}</Text>
              <Text style={styles.name} numberOfLines={2}>
                {item.nombre}
              </Text>
              <Text style={styles.price}>
                $ {item.precio.toLocaleString('es-AR')}
              </Text>
            </View>
          </Pressable>

          <GestureDetector gesture={pan}>
            <View style={styles.handle} testID={`drag-${id}`}>
              <Text style={styles.handleText}>≡</Text>
            </View>
          </GestureDetector>
        </View>
      </Swipeable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  fila: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: ITEM_HEIGHT,
  },

  card: {
    height: ITEM_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 18,
    paddingLeft: 14,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow,
  },

  contenido: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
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
    fontSize: 17,
    fontWeight: '700',
    marginTop: 4,
  },

  price: {
    color: colors.burgundy,
    fontSize: 15,
    fontWeight: '800',
    marginTop: 6,
  },

  handle: {
    width: 52,
    height: ITEM_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },

  handleText: {
    fontSize: 30,
    color: colors.gold,
  },

  deleteAction: {
    width: 110,
    height: ITEM_HEIGHT,
    marginLeft: 8,
    borderRadius: 18,
    backgroundColor: colors.burgundy,
    alignItems: 'center',
    justifyContent: 'center',
  },

  deleteText: {
    color: colors.goldLight,
    fontWeight: '800',
    fontSize: 15,
  },
});