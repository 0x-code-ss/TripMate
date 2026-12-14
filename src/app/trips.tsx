
import { StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function TripsScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">My Trips</ThemedText>

      <ThemedText type="subtitle">
        Your journeys, all in one place.
      </ThemedText>

      <ThemedText>
        You haven't planned any trips yet.
        Start exploring and plan your next adventure!
      </ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
});
