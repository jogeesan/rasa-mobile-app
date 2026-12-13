import { Feather } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { HomeStackParamList } from '../../../app/navigation/types';
import { FeedbackState } from '../../../components/FeedbackState';
import { OfflineBanner } from '../../../components/OfflineBanner';
import { PrimaryButton } from '../../../components/PrimaryButton';
import { toggleFavouriteAndPersist } from '../../favourites/localData';
import { useGetRecipeByIdQuery } from '../recipeApi';
import { RecipeDetails, RecipeSummary, readIngredients } from '../recipeTypes';
import { colors, radii, spacing } from '../../../theme/tokens';

type Props = NativeStackScreenProps<HomeStackParamList, 'RecipeDetails'>;

export function RecipeDetailsScreen({ route }: Props) {
  const { recipeId } = route.params;
  const dispatch = useAppDispatch();
  const isOnline = useAppSelector((state) => state.network.online);
  const { favourites, homeCache } = useAppSelector((state) => state.localData);
  const query = useGetRecipeByIdQuery(recipeId, { skip: !isOnline });
  const localRecipe: RecipeSummary | undefined = favourites.find((item) => item.idMeal === recipeId)
    ?? homeCache?.meals.find((item) => item.idMeal === recipeId);
  const recipe = query.currentData?.meals?.[0] ?? localRecipe;
  const isFavourite = favourites.some((item) => item.idMeal === recipeId);

  if (!recipe && query.isLoading) {
    return <FeedbackState kind="loading" message="Loading recipe details…" />;
  }

  if (!recipe) {
    return (
      <View style={styles.unavailable}>
        {!isOnline ? <OfflineBanner /> : null}
        <FeedbackState
          kind={isOnline ? 'error' : 'offline'}
          message={isOnline ? 'We could not load this recipe.' : 'This recipe is not saved on this device. Reconnect to load the details.'}
          onRetry={isOnline ? () => void query.refetch() : undefined}
        />
      </View>
    );
  }

  const details = recipe as RecipeDetails;
  const ingredients = readIngredients(details);
  const hasInstructions = Boolean(details.strInstructions?.trim());

  return (
    <ScrollView contentContainerStyle={styles.content}>
      {!isOnline ? <OfflineBanner /> : null}
      <Image accessibilityLabel={`${recipe.strMeal} recipe`} source={{ uri: recipe.strMealThumb }} style={styles.image} />
      <View style={styles.body}>
        {recipe.strCategory ? <Text style={styles.eyebrow}>{recipe.strCategory.toUpperCase()}</Text> : null}
        <Text style={styles.title}>{recipe.strMeal}</Text>
        {recipe.strArea ? <Text style={styles.area}>{recipe.strArea} cuisine</Text> : null}
        <PrimaryButton
          label={isFavourite ? 'Remove from favourites' : 'Save to favourites'}
          onPress={() => void dispatch(toggleFavouriteAndPersist(recipe))}
        />
        {ingredients.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Ingredients</Text>
            {ingredients.map(({ ingredient, measure }) => (
              <View key={`${ingredient}-${measure}`} style={styles.ingredientRow}>
                <Feather color={colors.primary} name="check" size={17} />
                <Text style={styles.ingredient}>{measure ? `${measure} ` : ''}{ingredient}</Text>
              </View>
            ))}
          </View>
        ) : null}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Method</Text>
          {hasInstructions ? (
            details.strInstructions.split(/\r?\n+/).filter(Boolean).map((step, index) => (
              <View key={`${index}-${step.slice(0, 12)}`} style={styles.stepRow}>
                <Text style={styles.stepNumber}>{index + 1}</Text>
                <Text style={styles.stepText}>{step.trim()}</Text>
              </View>
            ))
          ) : (
            <Text style={styles.unavailableText}>Connect to the internet to load the full ingredients and method.</Text>
          )}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  unavailable: { backgroundColor: colors.background, flex: 1 },
  content: { backgroundColor: colors.background, flexGrow: 1, paddingBottom: spacing.xl },
  image: { aspectRatio: 1.25, backgroundColor: colors.border, width: '100%' },
  body: { padding: spacing.md },
  eyebrow: { color: colors.primary, fontSize: 12, fontWeight: '800', letterSpacing: 1.2, marginBottom: spacing.sm },
  title: { color: colors.text, fontSize: 27, fontWeight: '800', marginBottom: spacing.xs },
  area: { color: colors.muted, fontSize: 15, marginBottom: spacing.md },
  section: { marginTop: spacing.xl },
  sectionTitle: { color: colors.text, fontSize: 21, fontWeight: '800', marginBottom: spacing.md },
  ingredientRow: { alignItems: 'flex-start', flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.sm },
  ingredient: { color: colors.text, flex: 1, fontSize: 15, lineHeight: 22 },
  stepRow: { alignItems: 'flex-start', flexDirection: 'row', gap: spacing.md, marginBottom: spacing.md },
  stepNumber: { alignItems: 'center', backgroundColor: colors.offlineBackground, borderRadius: radii.pill, color: colors.offline, fontSize: 14, fontWeight: '800', height: 30, lineHeight: 30, overflow: 'hidden', textAlign: 'center', width: 30 },
  stepText: { color: colors.text, flex: 1, fontSize: 15, lineHeight: 23 },
  unavailableText: { color: colors.muted, fontSize: 15, lineHeight: 22 },
});
