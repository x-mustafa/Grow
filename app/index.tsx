import { useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useUserPreferences } from '../hooks/useUserPreferences';

export default function Index() {
  const router = useRouter();
  const { preferences, loading } = useUserPreferences();

  useEffect(() => {
    if (!loading && preferences) {
      if (preferences.hasCompletedOnboarding) {
        router.replace('/(tabs)/feed');
      } else {
        router.replace('/onboarding/welcome');
      }
    }
  }, [loading, preferences]);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#667eea" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
