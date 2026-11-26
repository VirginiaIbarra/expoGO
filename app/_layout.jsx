import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { colors } from '../constants/theme';
import { CarritoProvider } from '../context/CarritoContext';
import { FavoritosProvider } from '../context/FavoritosContext';
import { UserProvider } from '../context/UserContext';

export default function RootLayout() {
  return (
    // Necesario para que funcionen los gestos (swipe y drag & drop).
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: colors.cream }}>
      <UserProvider>
        <FavoritosProvider>
          <CarritoProvider>
            <StatusBar style="dark" />
            <Stack
              screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: colors.cream },
              }}
            >
              <Stack.Screen name="(tabs)" />
              <Stack.Screen name="producto/[id]" />
            </Stack>
          </CarritoProvider>
        </FavoritosProvider>
      </UserProvider>
    </GestureHandlerRootView>
  );
}