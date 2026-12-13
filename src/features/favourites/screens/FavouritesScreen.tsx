import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { MainTabParamList } from '../../../app/navigation/types';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { FeedbackState } from '../../../components/FeedbackState';
import { OfflineBanner } from '../../../components/OfflineBanner';
import { RecipeCard } from '../../../components/RecipeCard';
import { toggleFavouriteAndPersist } from '../localData';
import { colors, spacing } from '../../../theme/tokens';

type Props = BottomTabScreenProps<MainTabParamList, 'Favourites'>;

export function FavouritesScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();
  const isOnline = useAppSelector((state) => state.network.online);
  const favourites = useAppSelector((state) => state.localData.favourites);

  return (
    <FlatList
      contentContainerStyle={styles.content}
      data={favourites}
      keyExtractor={(item) => item.idMeal}
      ListEmptyComponent={<FeedbackState kind="empty" title="No favourites yet" message="Save a recipe you love and it will be waiting here, even when you are offline." />}
      ListHeaderComponent={(
        <View>
          {!isOnline ? <OfflineBanner /> : null}
          <View style={styles.header}>
            <Text style={styles.title}>Your favourites</Text>
            <Text style={styles.subtitle}>{favourites.length ? 'Recipes you saved for later.' : 'Your saved recipes will appear here.'}</Text>
          </View>
        </View>
      )}
      renderItem={({ item }) => (
        <RecipeCard
          isFavourite
          onPress={() => navigation.navigate('Discover', { screen: 'RecipeDetails', params: { recipeId: item.idMeal } })}
          onToggleFavourite={() => void dispatch(toggleFavouriteAndPersist(item))}
          recipe={item}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  content: { backgroundColor: colors.background, flexGrow: 1, padding: spacing.md },
  header: { paddingBottom: spacing.lg, paddingTop: spacing.lg },
  title: { color: colors.text, fontSize: 27, fontWeight: '800', marginBottom: spacing.xs },
  subtitle: { color: colors.muted, fontSize: 15, lineHeight: 21 },
});
