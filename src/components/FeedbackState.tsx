import { Feather } from '@expo/vector-icons';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '../theme/tokens';

interface FeedbackStateProps {
  kind: 'loading' | 'error' | 'empty' | 'offline';
  title?: string;
  message: string;
  onRetry?: () => void;
}

export function FeedbackState({ kind, title, message, onRetry }: FeedbackStateProps) {
  const icon = kind === 'error' ? 'alert-circle' : kind === 'offline' ? 'wifi-off' : 'coffee';

  return (
    <View style={styles.container}>
      {kind === 'loading' ? (
        <ActivityIndicator color={colors.primary} size="large" />
      ) : (
        <Feather color={kind === 'error' ? colors.danger : colors.primary} name={icon} size={34} />
      )}
      {title ? <Text style={styles.title}>{title}</Text> : null}
      <Text style={styles.message}>{message}</Text>
      {onRetry ? (
        <Pressable accessibilityRole="button" onPress={onRetry} style={styles.retry}>
          <Text style={styles.retryText}>Try again</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: spacing.md, justifyContent: 'center', padding: spacing.xl },
  title: { color: colors.text, fontSize: 20, fontWeight: '700', textAlign: 'center' },
  message: { color: colors.muted, fontSize: 15, lineHeight: 22, textAlign: 'center' },
  retry: { alignItems: 'center', backgroundColor: colors.primary, borderRadius: 12, justifyContent: 'center', minHeight: 48, minWidth: 120 },
  retryText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
});
