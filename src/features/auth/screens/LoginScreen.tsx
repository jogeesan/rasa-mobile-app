import { zodResolver } from '@hookform/resolvers/zod';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useForm } from 'react-hook-form';
import { AuthStackParamList } from '../../../app/navigation/types';
import { useAppDispatch } from '../../../app/hooks';
import { FormField } from '../../../components/FormField';
import { PrimaryButton } from '../../../components/PrimaryButton';
import { login } from '../authApi';
import { saveSession } from '../authSession';
import { loginSchema } from '../authValidation';
import { colors, spacing } from '../../../theme/tokens';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

type LoginForm = { username: string; password: string };

export function LoginScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();
  const [requestError, setRequestError] = useState<string | null>(null);
  const { control, handleSubmit, formState: { isSubmitting } } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
  });

  const submit = handleSubmit(async (values) => {
    setRequestError(null);
    try {
      const result = await login(values);
      await saveSession(result, dispatch);
    } catch (error) {
      setRequestError(error instanceof Error ? error.message : 'Unable to sign in right now.');
    }
  });

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.hero}>
          <Text style={styles.eyebrow}>GOOD FOOD, CLOSE TO HOME</Text>
          <Text style={styles.title}>Welcome to Rasa</Text>
          <Text style={styles.subtitle}>Find something delicious to cook today.</Text>
        </View>
        <FormField autoComplete="username" control={control} label="Username" name="username" placeholder="Your username" />
        <FormField autoComplete="current-password" control={control} label="Password" name="password" placeholder="Your password" secureTextEntry />
        {requestError ? <Text accessibilityRole="alert" style={styles.requestError}>{requestError}</Text> : null}
        <PrimaryButton label="Sign in" loading={isSubmitting} onPress={() => void submit()} />
        <View style={styles.footer}>
          <Text style={styles.footerText}>New to Rasa?</Text>
          <Pressable accessibilityRole="button" onPress={() => navigation.navigate('Register')} style={styles.linkTarget}>
            <Text style={styles.link}>Create an account</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  content: { flexGrow: 1, justifyContent: 'center', padding: spacing.lg },
  hero: { marginBottom: spacing.xl },
  eyebrow: { color: colors.primary, fontSize: 12, fontWeight: '800', letterSpacing: 1.5, marginBottom: spacing.sm },
  title: { color: colors.text, fontSize: 31, fontWeight: '800', marginBottom: spacing.sm },
  subtitle: { color: colors.muted, fontSize: 16, lineHeight: 23 },
  requestError: { color: colors.danger, fontSize: 14, marginBottom: spacing.md },
  footer: { alignItems: 'center', flexDirection: 'row', gap: spacing.xs, justifyContent: 'center', marginTop: spacing.lg },
  footerText: { color: colors.muted, fontSize: 15 },
  linkTarget: { justifyContent: 'center', minHeight: 48, paddingHorizontal: spacing.xs },
  link: { color: colors.primary, fontSize: 15, fontWeight: '700' },
});
