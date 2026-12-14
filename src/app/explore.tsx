
import { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import PlaceCard from '@/components/places/PlaceCard';
import {
  mockPlaces,
  type PlaceCategory,
} from '@/features/places/mockPlaces';

const categories = [
  'All',
  'Hotels',
  'Restaurants',
  'Cafes',
  'Attractions',
  'Parks',
  'Museums',
] as const;

type CategoryFilter = (typeof categories)[number];

export default function ExploreScreen() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>('All');

  const filteredPlaces = useMemo(() => {
    const query = search.trim().toLowerCase();

    return mockPlaces.filter((place) => {
      const matchesSearch =
        place.name.toLowerCase().includes(query) ||
        place.location.toLowerCase().includes(query);

      const matchesCategory =
        selectedCategory === 'All' ||
        place.category === (selectedCategory as PlaceCategory);

      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  const handlePlacePress = (placeId: string) => {
    // Place Details navigation can be connected once its route is available.
    console.log('Selected place:', placeId);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredPlaces}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PlaceCard
            place={item}
            onPress={() => handlePlacePress(item.id)}
          />
        )}
        ListHeaderComponent={
          <View>
            <Text style={styles.heading}>Explore Places</Text>
            <Text style={styles.subtitle}>
              Discover amazing places for your next adventure.
            </Text>

            <View style={styles.searchContainer}>
              <Text style={styles.searchIcon}>⌕</Text>

              <TextInput
                style={styles.searchInput}
                placeholder="Search places..."
                placeholderTextColor="#9CA3AF"
                value={search}
                onChangeText={setSearch}
                returnKeyType="search"
              />

              {search.length > 0 && (
                <Pressable onPress={() => setSearch('')}>
                  <Text style={styles.clearButton}>×</Text>
                </Pressable>
              )}
            </View>

            <Text style={styles.sectionTitle}>Categories</Text>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoryList}
            >
              {categories.map((category) => {
                const isSelected = selectedCategory === category;

                return (
                  <Pressable
                    key={category}
                    onPress={() => setSelectedCategory(category)}
                    style={[
                      styles.categoryChip,
                      isSelected && styles.selectedChip,
                    ]}
                  >
                    <Text
                      style={[
                        styles.categoryText,
                        isSelected && styles.selectedCategoryText,
                      ]}
                    >
                      {category}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>

            <View style={styles.resultsHeader}>
              <Text style={styles.sectionTitle}>Popular Places</Text>
              <Text style={styles.resultsCount}>
                {filteredPlaces.length} found
              </Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>🔍</Text>
            <Text style={styles.emptyTitle}>No places found</Text>
            <Text style={styles.emptyMessage}>
              Try another search or select a different category.
            </Text>
            <Pressable
              style={styles.resetButton}
              onPress={() => {
                setSearch('');
                setSelectedCategory('All');
              }}
            >
              <Text style={styles.resetButtonText}>Clear filters</Text>
            </Pressable>
          </View>
        }
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 30,
  },
  heading: {
    fontSize: 28,
    fontWeight: '800',
    color: '#111827',
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 6,
    marginBottom: 22,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 52,
  },
  searchIcon: {
    fontSize: 25,
    color: '#6B7280',
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#111827',
  },
  clearButton: {
    fontSize: 24,
    color: '#6B7280',
    paddingHorizontal: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginTop: 24,
    marginBottom: 14,
  },
  categoryList: {
    gap: 10,
    paddingBottom: 4,
  },
  categoryChip: {
    paddingHorizontal: 17,
    paddingVertical: 10,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  selectedChip: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  categoryText: {
    color: '#4B5563',
    fontSize: 13,
    fontWeight: '600',
  },
  selectedCategoryText: {
    color: '#FFFFFF',
  },
  resultsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  resultsCount: {
    color: '#6B7280',
    fontSize: 13,
    marginTop: 24,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 45,
  },
  emptyIcon: {
    fontSize: 38,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  emptyMessage: {
    fontSize: 13,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 8,
  },
  resetButton: {
    marginTop: 18,
    backgroundColor: '#2563EB',
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: 10,
  },
  resetButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
