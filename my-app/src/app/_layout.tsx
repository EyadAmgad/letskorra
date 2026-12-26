import { DarkTheme, DefaultTheme, ErrorBoundaryProps, LocaleProvider, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { Button } from '@/components/ui/button';
import { HomeButton } from '@/components/ui/home-button';
import { useMatchesStore } from '@/features/matches';
import { useProfileStore } from '@/features/profile';
import { tr, useLanguageStore } from '@/lib/i18n';
import { useHydrated } from '@/lib/use-hydrated';
import { spacing } from '@/theme';
import { useIsDark, useThemeStore } from '@/theme/preference';
import { useTheme } from '@/theme/use-theme';

SplashScreen.preventAutoHideAsync();

const STORES = [useLanguageStore, useMatchesStore, useProfileStore, useThemeStore];

export function ErrorBoundary({ retry }: ErrorBoundaryProps) {
  const theme = useTheme();
  return (
    <View style={[styles.error, { backgroundColor: theme.background }]}>
      <Text style={[styles.errorText, { color: theme.text }]}>{tr('error.screen')}</Text>
      <Button label={tr('error.retry')} onPress={retry} />
    </View>
  );
}

export default function RootLayout() {
  const isDark = useIsDark();
  const theme = useTheme();
  const language = useLanguageStore((s) => s.language);
  const hydrated = useHydrated(STORES);
  const direction = language === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    if (hydrated) SplashScreen.hideAsync();
  }, [hydrated]);

  useEffect(() => {
    if (Platform.OS === 'web') document.documentElement.dir = direction;
  }, [direction]);

  if (!hydrated) return null;

  const base = isDark ? DarkTheme : DefaultTheme;
  const navigationTheme = {
    ...base,
    colors: {
      ...base.colors,
      primary: theme.primary,
      background: theme.background,
      card: theme.background,
      text: theme.text,
      border: theme.border,
    },
  };

  return (
    <LocaleProvider direction={direction}>
      <ThemeProvider value={navigationTheme}>
        {/* Changing the key redraws every screen in the new language. */}
        <GestureHandlerRootView key={language} style={[styles.root, { direction }]}>
          <StatusBar style={isDark ? 'light' : 'dark'} />
          {/* The first screen in the stack has no back button. canGoBack() is not up to date here right after a push. */}
          <Stack
            screenOptions={({ navigation, route }) =>
              navigation.getState().routes[0]?.key === route.key ? { headerLeft: () => <HomeButton /> } : {}
            }>
            <Stack.Screen name="(drawer)" options={{ headerShown: false }} />
            <Stack.Screen name="profile" options={{ title: tr('profile.title') }} />
            <Stack.Screen name="how-it-works" options={{ title: tr('menu.howItWorks') }} />
            <Stack.Screen name="about" options={{ title: tr('menu.about') }} />
            <Stack.Screen name="matches/[id]" options={{ title: tr('match.screen') }} />
          </Stack>
        </GestureHandlerRootView>
      </ThemeProvider>
    </LocaleProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  error: { flex: 1, justifyContent: 'center', padding: spacing.lg, gap: spacing.md },
  errorText: { fontSize: 20, fontWeight: '700', textAlign: 'center' },
});
