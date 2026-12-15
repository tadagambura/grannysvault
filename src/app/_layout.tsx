import { lockWays } from '@/domain/lockWords';
import { Fraunces_700Bold, useFonts } from '@expo-google-fonts/fraunces';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { View } from 'react-native';
import { Intro, IntroEmoji } from '@/kit/Intro';
import { prefsStore } from '@/kit/prefs';
import { KitRoot } from '@/kit/Root';
import { useTheme } from '@/kit/theme';
import { brand } from '@/brand';
import { LockGate } from '@/components/LockGate';

SplashScreen.preventAutoHideAsync().catch(() => {});
const usePrefs = prefsStore('grannysvault', 10);

function Shell() {
  const { c } = useTheme();
  const onboarded = usePrefs((s) => s.onboarded);
  // The intro has the screen to itself: drawn over the lock screen, Android hid half its text.
  if (!onboarded)
    return (
      <View style={{ flex: 1, backgroundColor: c.bg }}>
        <Intro
          title="Everything in one safe place"
          body="Logins, where the will is kept, policy numbers, GP and medication: the things a family needs when it matters."
          art={<IntroEmoji>👵</IntroEmoji>}
          points={[
            { emoji: '🔐', text: `Only you can open it, with ${lockWays}.` },
            { emoji: '🗺️', text: 'Mark the essentials and they appear on one calm emergency page.' },
          ]}
          cta="Set up the vault"
          onStart={() => usePrefs.getState().setOnboarded()}
        />
      </View>
    );
  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <LockGate>
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: c.bg } }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="entry" options={{ headerShown: true, title: 'Entry', presentation: 'modal', headerTintColor: c.text, headerStyle: { backgroundColor: c.bg }, headerShadowVisible: false }} />
        </Stack>
      </LockGate>
    </View>
  );
}

export default function RootLayout() {
  const [loaded, error] = useFonts({ Fraunces_700Bold });
  useEffect(() => {
    if (loaded || error) SplashScreen.hideAsync().catch(() => {});
  }, [loaded, error]);
  if (!loaded && !error) return null;
  return (
    <KitRoot brand={brand}>
      <Shell />
    </KitRoot>
  );
}
