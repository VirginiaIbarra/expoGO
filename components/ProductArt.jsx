import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../constants/theme';

// Ilustración del producto: emoji grande sobre un fondo suave con un aro dorado.
export default function ProductArt({ emoji, tono, size = 96, style }) {
  const aro = size * 0.8;

  return (
    <View
      style={[
        styles.box,
        {
          width: size,
          height: size,
          borderRadius: size * 0.2,
          backgroundColor: tono || colors.parchment,
        },
        style,
      ]}
    >
      <View
        style={[
          styles.aro,
          { width: aro, height: aro, borderRadius: aro / 2 },
        ]}
      />
      <Text style={{ fontSize: size * 0.44 }}>{emoji}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.goldLight,
    overflow: 'hidden',
  },
  aro: {
    position: 'absolute',
    borderWidth: 1,
    borderColor: colors.goldLight,
  },
});