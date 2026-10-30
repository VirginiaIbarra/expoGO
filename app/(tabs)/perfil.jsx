import * as ImagePicker from 'expo-image-picker';
import { useEffect, useState } from 'react';
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, serif, shadow } from '../../constants/theme';
import { useFavoritos } from '../../context/FavoritosContext';
import { useUser } from '../../context/UserContext';

export default function Perfil() {
  const insets = useSafeAreaInsets();
  const { user, updateUser, resetUser } = useUser();
  const { favoritos } = useFavoritos();

  const [nombre, setNombre] = useState(user.nombre);
  const [email, setEmail] = useState(user.email);

  // Cuando termina de cargar el usuario guardado, actualizamos los campos.
  useEffect(() => {
    setNombre(user.nombre);
    setEmail(user.email);
  }, [user.nombre, user.email]);

  const sacarFoto = async () => {
    const permiso = await ImagePicker.requestCameraPermissionsAsync();
    if (!permiso.granted) {
      Alert.alert('Permiso denegado', 'Necesitamos acceso a la cámara.');
      return;
    }

    const resultado = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!resultado.canceled) {
      updateUser({ foto: resultado.assets[0].uri });
    }
  };

  const elegirDeGaleria = async () => {
    const resultado = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!resultado.canceled) {
      updateUser({ foto: resultado.assets[0].uri });
    }
  };

  const guardar = () => {
    updateUser({ nombre: nombre.trim(), email: email.trim() });
    Alert.alert('Listo', 'Tus datos se guardaron.');
  };

  const borrarDatos = () => {
    resetUser();
    setNombre('');
    setEmail('');
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Text style={styles.eyebrow}>✝  MI CUENTA</Text>

        <View style={styles.avatarRing}>
          {user.foto ? (
            <Image source={{ uri: user.foto }} style={styles.avatar} />
          ) : (
            <View style={[styles.avatar, styles.avatarVacio]}>
              <Text style={styles.avatarInicial}>
                {(user.nombre || '✝').charAt(0).toUpperCase()}
              </Text>
            </View>
          )}
        </View>

        <Text style={styles.saludo}>
          {user.nombre ? `La paz sea contigo, ${user.nombre}` : 'La paz sea contigo'}
        </Text>

        <View style={styles.fotoBotones}>
          <Pressable style={styles.botonFoto} onPress={sacarFoto}>
            <Text style={styles.botonFotoText}>📷  Sacar foto</Text>
          </Pressable>
          <Pressable style={styles.botonFoto} onPress={elegirDeGaleria}>
            <Text style={styles.botonFotoText}>🖼️  Galería</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.body}>
        <View style={styles.stats}>
          <Text style={styles.statsNumero}>{favoritos.length}</Text>
          <Text style={styles.statsLabel}>artículos favoritos</Text>
        </View>

        <Text style={styles.label}>Nombre</Text>
        <TextInput
          style={styles.input}
          value={nombre}
          onChangeText={setNombre}
          placeholder="Tu nombre"
          placeholderTextColor="#B5A89B"
        />

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="tu@email.com"
          placeholderTextColor="#B5A89B"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Pressable style={styles.botonPrim} onPress={guardar}>
          <Text style={styles.botonPrimText}>Guardar</Text>
        </Pressable>

        <Pressable onPress={borrarDatos}>
          <Text style={styles.borrar}>Borrar datos del perfil</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.cream,
  },

  content: {
    paddingBottom: 40,
  },

  header: {
    backgroundColor: colors.burgundy,
    alignItems: 'center',
    paddingBottom: 28,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    borderBottomWidth: 3,
    borderColor: colors.gold,
  },

  eyebrow: {
    color: colors.goldLight,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.6,
    marginBottom: 18,
  },

  avatarRing: {
    padding: 4,
    borderRadius: 80,
    borderWidth: 2,
    borderColor: colors.gold,
  },

  avatar: {
    width: 128,
    height: 128,
    borderRadius: 64,
    backgroundColor: colors.parchment,
  },

  avatarVacio: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarInicial: {
    fontFamily: serif,
    fontSize: 52,
    fontWeight: '700',
    color: colors.burgundy,
  },

  saludo: {
    color: colors.white,
    fontFamily: serif,
    fontSize: 22,
    fontStyle: 'italic',
    marginTop: 16,
    paddingHorizontal: 20,
    textAlign: 'center',
  },

  fotoBotones: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 18,
  },

  botonFoto: {
    borderWidth: 1.5,
    borderColor: colors.goldLight,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },

  botonFotoText: {
    color: colors.goldLight,
    fontWeight: '700',
    fontSize: 14,
  },

  body: {
    padding: 20,
  },

  stats: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 16,
    marginBottom: 12,
    ...shadow,
  },

  statsNumero: {
    color: colors.burgundy,
    fontFamily: serif,
    fontSize: 36,
    fontWeight: '700',
  },

  statsLabel: {
    color: colors.muted,
    fontSize: 14,
  },

  label: {
    color: colors.ink,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 6,
    marginTop: 12,
  },

  input: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 16,
    color: colors.ink,
  },

  botonPrim: {
    backgroundColor: colors.burgundy,
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 24,
  },

  botonPrimText: {
    color: colors.goldLight,
    fontSize: 16,
    fontWeight: '800',
  },

  borrar: {
    color: colors.danger,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 24,
  },
});