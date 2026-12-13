import { zodResolver } from '@hookform/resolvers/zod';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useForm } from 'react-hook-form';
import { AuthStackParamList } from '../../../app/navigation/types';
import { FormField } from '../../../components/FormField';
import { PrimaryButton } from '../../../components/PrimaryButton';
import { colors, spacing } from '../../../theme/tokens';
import { register } from '../authApi';
import { RegisterValues } from '../authTypes';
import { registrationSchema } from '../authValidation';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export function RegisterScreen({ navigation }: Props) {
  const [requestError, setRequestError] = useState<string | null>(null);
  const { control, handleSubmit, formState: { isSubmitting } } = useForm<RegisterValues>({
    resolver: zodResolver(registrationSchema),
    defaultValues: { firstName: '', lastName: '', username: '', email: '', password: '' },
  });

  const submit = handleSubmit(async (values) => {
    setRequestError(null);
    try {
      await register(values);
      navigation.navigate('Login');
    } catch (error) {
      setRequestError(error instanceof Error ? error.message : 'Unable to create your account.');
    }
  });

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <Text style={styles.title}>Create your account</Text>
          <Text style={styles.subtitle}>A little profile helps make this kitchen yours.</Text>
        </View>
        <FormField autoComplete="given-name" control={control} label="First name" name="firstName" placeholder="First name" />
        <FormField autoComplete="family-name" control={control} label="Last name" name="lastName" placeholder="Last name" />
        <FormField autoComplete="username-new" control={control} label="Username" name="username" placeholder="Choose a username" />
        <FormField autoComplete="email" control={control} keyboardType="email-address" label="Email" name="email" placeholder="you@example.com" />
        <FormField autoComplete="new-password" control={control} label="Password" name="password" placeholder="At least 6 characters" secureTextEntry />
        {requestError ? <Text accessibilityRole="alert" style={styles.requestError}>{requestError}</Text> : null}
        <PrimaryButton label="Create account" loading={isSubmitting} onPress={() => void submit()} />
        <View style={styles.footer}>
          <Text style={styles.footerText}>Already registered?</Text>
          <Pressable accessibilityRole="button" onPress={() => navigation.navigate('Login')} style={styles.linkTarget}>
            <Text style={styles.link}>Sign in</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { backgroundColor: colors.background, flex: 1 },
  content: { flexGrow: 1, justifyContent: 'center', padding: spacing.lg },
  header: { marginBottom: spacing.lg },
  title: { color: colors.text, fontSize: 28, fontWeight: '800', marginBottom: spacing.sm },
  subtitle: { color: colors.muted, fontSize: 15, lineHeight: 22 },
  requestError: { color: colors.danger, fontSize: 14, marginBottom: spacing.md },
  footer: { alignItems: 'center', flexDirection: 'row', gap: spacing.xs, justifyContent: 'center', marginTop: spacing.md },
  footerText: { color: colors.muted, fontSize: 15 },
  linkTarget: { justifyContent: 'center', minHeight: 48, paddingHorizontal: spacing.xs },
  link: { color: colors.primary, fontSize: 15, fontWeight: '700' },
});
