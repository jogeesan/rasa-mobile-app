import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '../theme/tokens';

export function OfflineBanner() {
  return (
    <View accessibilityRole="alert" style={styles.banner}>
      <Feather color={colors.offline} name="wifi-off" size={17} />
      <Text style={styles.text}>Offline — showing saved recipes</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    alignItems: 'center',
    backgroundColor: colors.offlineBackground,
    flexDirection: 'row',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  text: { color: colors.offline, fontSize: 14, fontWeight: '600' },
});
