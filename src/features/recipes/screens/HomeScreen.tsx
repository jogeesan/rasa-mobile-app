import { Feather } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ReactElement, useEffect, useState } from 'react';
import { FlatList, Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { HomeStackParamList } from '../../../app/navigation/types';
import { FeedbackState } from '../../../components/FeedbackState';
import { OfflineBanner } from '../../../components/OfflineBanner';
import { RecipeCard } from '../../../components/RecipeCard';
import { toggleFavouriteAndPersist, saveHomeCache } from '../../favourites/localData';
import { useGetCategoriesQuery, useGetMealsByCategoryQuery } from '../recipeApi';
import { RecipeSummary } from '../recipeTypes';
import { colors, radii, spacing } from '../../../theme/tokens';

type Props = NativeStackScreenProps<HomeStackParamList, 'Home'>;
const EMPTY_MEALS: RecipeSummary[] = [];

export function HomeScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();
  const isOnline = useAppSelector((state) => state.network.online);
  const user = useAppSelector((state) => state.auth.user);
  const favourites = useAppSelector((state) => state.localData.favourites);
  const homeCache = useAppSelector((state) => state.localData.homeCache);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(homeCache?.category ?? null);

  const categoriesQuery = useGetCategoriesQuery(undefined, { skip: !isOnline });
  const categories = categoriesQuery.currentData?.categories ?? [];
  const category = !isOnline && homeCache
    ? homeCache.category
    : selectedCategory ?? categories[0]?.strCategory ?? homeCache?.category ?? '';
  const mealsQuery = useGetMealsByCategoryQuery(category, {
    skip: !isOnline || !category,
    refetchOnMountOrArgChange: true,
  });
  const meals = mealsQuery.currentData?.meals ?? EMPTY_MEALS;
  const cachedMeals = homeCache?.category === category ? homeCache.meals : EMPTY_MEALS;
  const visibleMeals = meals.length ? meals : cachedMeals;
  const fullName = [user?.firstName, user?.lastName].filter(Boolean).join(' ');

  useEffect(() => {
    if (category && meals.length > 0) {
      saveHomeCache({ category, meals, savedAt: Date.now() }, dispatch);
    }
  }, [category, dispatch, meals]);

  const refresh = () => {
    if (isOnline) {
      void categoriesQuery.refetch();
      if (category) void mealsQuery.refetch();
    }
  };

  const listHeader = (
    <View>
      {!isOnline ? <OfflineBanner /> : null}
      <View style={styles.intro}>
        <Text style={styles.greeting}>{fullName ? `Hello, ${fullName}` : 'Hello there'}</Text>
        <Text style={styles.headline}>What sounds good today?</Text>
        <Text style={styles.supporting}>A recipe for every kind of day.</Text>
      </View>
      <View style={styles.categorySection}>
        <Text style={styles.sectionTitle}>Browse by category</Text>
        <ScrollView contentContainerStyle={styles.categoryList} horizontal showsHorizontalScrollIndicator={false}>
          {categories.length > 0 ? categories.map((item) => (
            <Pressable
              accessibilityRole="button"
              key={item.idCategory}
              onPress={() => setSelectedCategory(item.strCategory)}
              style={[styles.categoryChip, category === item.strCategory ? styles.categoryChipActive : null]}
            >
              <Text style={[styles.categoryText, category === item.strCategory ? styles.categoryTextActive : null]}>{item.strCategory}</Text>
            </Pressable>
          )) : category ? (
            <View style={styles.categoryChip}>
              <Text style={styles.categoryText}>{category}</Text>
            </View>
          ) : null}
        </ScrollView>
      </View>
      <View style={styles.recipeHeading}>
        <Text style={styles.sectionTitle}>{category || 'Recipes'}</Text>
        {visibleMeals.length > 0 && !isOnline ? <Text style={styles.savedLabel}>Saved</Text> : null}
      </View>
      {mealsQuery.isError && visibleMeals.length > 0 ? (
        <View style={styles.staleNotice}>
          <Feather color={colors.offline} name="info" size={16} />
          <Text style={styles.staleText}>Showing your saved list. Refresh when your connection is back.</Text>
        </View>
      ) : null}
    </View>
  );

  let emptyState: ReactElement | undefined;
  if (mealsQuery.isLoading && visibleMeals.length === 0) {
    emptyState = <FeedbackState kind="loading" message="Finding recipes for you…" />;
  } else if (!category && categoriesQuery.isLoading) {
    emptyState = <FeedbackState kind="loading" message="Loading recipe categories…" />;
  } else if (!category && categoriesQuery.isError) {
    emptyState = <FeedbackState kind="error" message="We couldn't load recipe categories." onRetry={refresh} />;
  } else if (mealsQuery.isError && visibleMeals.length === 0) {
    emptyState = <FeedbackState kind="error" message="We couldn't load recipes." onRetry={refresh} />;
  } else if (!isOnline && visibleMeals.length === 0) {
    emptyState = <FeedbackState kind="offline" title="No saved list yet" message="Connect to the internet once to load recipes. They will be ready here next time." />;
  } else if (isOnline && category && !mealsQuery.isLoading && !mealsQuery.isError && !mealsQuery.currentData?.meals?.length) {
    emptyState = <FeedbackState kind="empty" title="No recipes found" message="Try another category." />;
  }

  return (
    <FlatList
      contentContainerStyle={styles.listContent}
      data={visibleMeals}
      keyExtractor={(item) => item.idMeal}
      ListEmptyComponent={emptyState}
      ListHeaderComponent={listHeader}
      refreshControl={<RefreshControl refreshing={isOnline && mealsQuery.isFetching} onRefresh={refresh} tintColor={colors.primary} />}
      renderItem={({ item }) => {
        const isFavourite = favourites.some((saved) => saved.idMeal === item.idMeal);
        return (
          <RecipeCard
            isFavourite={isFavourite}
            onPress={() => navigation.navigate('RecipeDetails', { recipeId: item.idMeal })}
            onToggleFavourite={() => void dispatch(toggleFavouriteAndPersist(item))}
            recipe={item}
          />
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  listContent: { backgroundColor: colors.background, flexGrow: 1, paddingBottom: spacing.lg, paddingHorizontal: spacing.md },
  intro: { paddingBottom: spacing.lg, paddingTop: spacing.lg },
  greeting: { color: colors.muted, fontSize: 14, fontWeight: '600', marginBottom: spacing.xs },
  headline: { color: colors.text, fontSize: 25, fontWeight: '800', marginBottom: spacing.xs },
  supporting: { color: colors.muted, fontSize: 15 },
  categorySection: { marginBottom: spacing.lg },
  sectionTitle: { color: colors.text, fontSize: 19, fontWeight: '700' },
  categoryList: { gap: spacing.sm, paddingVertical: spacing.md },
  categoryChip: { alignItems: 'center', backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radii.pill, borderWidth: 1, justifyContent: 'center', minHeight: 44, paddingHorizontal: spacing.md },
  categoryChipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  categoryText: { color: colors.text, fontSize: 14, fontWeight: '600' },
  categoryTextActive: { color: '#FFFFFF' },
  recipeHeading: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.md },
  savedLabel: { color: colors.success, fontSize: 13, fontWeight: '700' },
  staleNotice: { alignItems: 'center', backgroundColor: colors.offlineBackground, borderRadius: 10, flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.md, padding: spacing.md },
  staleText: { color: colors.offline, flex: 1, fontSize: 13, lineHeight: 19 },
});
