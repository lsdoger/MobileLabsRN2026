import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import AppHeader from '@/components/app-header';
import { Colors } from '@/constants/theme';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          header: (props) => <AppHeader {...props} />,
          contentStyle: { backgroundColor: Colors.background },
        }}>
        <Stack.Screen name="index" options={{ title: 'Файловий менеджер' }} />
        <Stack.Screen name="file" options={{ title: 'Файл' }} />
        <Stack.Screen name="create" options={{ title: 'Створення', presentation: 'modal' }} />
        <Stack.Screen name="info" options={{ title: 'Інформація', presentation: 'modal' }} />
      </Stack>
    </SafeAreaProvider>
  );
}
