import { Feather } from '@expo/vector-icons';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { RecipeSummary } from '../features/recipes/recipeTypes';
import { colors, radii, spacing } from '../theme/tokens';

interface RecipeCardProps {
  recipe: RecipeSummary;
  isFavourite: boolean;
  onPress: () => void;
  onToggleFavourite: () => void;
}

export function RecipeCard({ recipe, isFavourite, onPress, onToggleFavourite }: RecipeCardProps) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.card}>
      <Image accessibilityLabel={`${recipe.strMeal} recipe`} source={{ uri: recipe.strMealThumb }} style={styles.image} />
      <View style={styles.content}>
        <View style={styles.textBlock}>
          <Text numberOfLines={2} style={styles.title}>{recipe.strMeal}</Text>
          {recipe.strCategory ? <Text style={styles.category}>{recipe.strCategory}</Text> : null}
        </View>
        <Pressable
          accessibilityLabel={isFavourite ? `Remove ${recipe.strMeal} from favourites` : `Save ${recipe.strMeal} to favourites`}
          accessibilityRole="button"
          hitSlop={8}
          onPress={(event) => {
            event.stopPropagation();
            onToggleFavourite();
          }}
          style={styles.favouriteButton}
        >
          <Feather color={isFavourite ? colors.primary : colors.muted} fill={isFavourite ? colors.primary : 'transparent'} name="heart" size={21} />
        </Pressable>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radii.md, borderWidth: 1, marginBottom: spacing.md, overflow: 'hidden' },
  image: { aspectRatio: 1.7, backgroundColor: colors.border, width: '100%' },
  content: { alignItems: 'center', flexDirection: 'row', gap: spacing.sm, justifyContent: 'space-between', padding: spacing.md },
  textBlock: { flex: 1, gap: spacing.xs },
  title: { color: colors.text, fontSize: 17, fontWeight: '700' },
  category: { color: colors.muted, fontSize: 13 },
  favouriteButton: { alignItems: 'center', borderRadius: 24, justifyContent: 'center', minHeight: 48, minWidth: 48 },
});
