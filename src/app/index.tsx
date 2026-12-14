
import { StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <ThemedText type="title">TripMate</ThemedText>
        <ThemedText type="subtitle">
          Your journey starts here.
        </ThemedText>
      </View>

      <View style={styles.content}>
        <ThemedText type="title">
          Welcome to TripMate!
        </ThemedText>

        <ThemedText>
          Discover new destinations, plan your trips,
          and save your favourite places.
        </ThemedText>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    gap: 32,
  },
  header: {
    gap: 8,
    paddingTop: 20,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
});
