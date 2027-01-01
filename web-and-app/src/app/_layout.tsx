import { DarkTheme, Stack, ThemeProvider } from 'expo-router';
import { useFonts } from 'expo-font';
import { StatusBar } from 'react-native';
import { bg } from '@/components/ui';

export default function RootLayout() {
  const [ready, error] = useFonts({
    Outfit: require('@expo-google-fonts/outfit/500Medium/Outfit_500Medium.ttf'),
    OutfitBold: require('@expo-google-fonts/outfit/700Bold/Outfit_700Bold.ttf'),
    OutfitBlack: require('@expo-google-fonts/outfit/900Black/Outfit_900Black.ttf'),
  });
  if (!ready && !error) return null;
  return (
    <ThemeProvider value={{ ...DarkTheme, colors: { ...DarkTheme.colors, background: bg } }}>
      <StatusBar barStyle="light-content" />
      <Stack screenOptions={{ headerShown: false }} />
    </ThemeProvider>
  );
}
