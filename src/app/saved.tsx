
import { StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function SavedScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Saved Places</ThemedText>

      <ThemedText type="subtitle">
        Your favourite destinations.
      </ThemedText>

      <ThemedText>
        Places you save while exploring will appear here.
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
