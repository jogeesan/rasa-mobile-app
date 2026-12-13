import { Feather } from '@expo/vector-icons';
import { Control, Controller, FieldPath, FieldValues } from 'react-hook-form';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { colors, radii, spacing } from '../theme/tokens';

interface FormFieldProps<T extends FieldValues> extends TextInputProps {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
}

export function FormField<T extends FieldValues>({ control, name, label, secureTextEntry, ...inputProps }: FormFieldProps<T>) {
  const [passwordVisible, setPasswordVisible] = useState(false);

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onBlur, onChange, value }, fieldState: { error } }) => (
        <View style={styles.field}>
          <Text style={styles.label}>{label}</Text>
          <View style={styles.inputContainer}>
            <TextInput
              autoCapitalize="none"
              onBlur={onBlur}
              onChangeText={onChange}
              placeholderTextColor={colors.muted}
              secureTextEntry={secureTextEntry && !passwordVisible}
              style={[styles.input, secureTextEntry ? styles.passwordInput : null, error ? styles.inputError : null]}
              value={value as string}
              {...inputProps}
            />
            {secureTextEntry ? (
              <Pressable
                accessibilityLabel={passwordVisible ? 'Hide password' : 'Show password'}
                accessibilityRole="button"
                onPress={() => setPasswordVisible((visible) => !visible)}
                style={styles.visibilityButton}
              >
                <Feather color={colors.muted} name={passwordVisible ? 'eye-off' : 'eye'} size={20} />
              </Pressable>
            ) : null}
          </View>
          {error ? <Text accessibilityRole="alert" style={styles.error}>{error.message}</Text> : null}
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  field: { gap: spacing.xs, marginBottom: spacing.md },
  label: { color: colors.text, fontSize: 14, fontWeight: '600' },
  inputContainer: { justifyContent: 'center' },
  input: { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radii.sm, borderWidth: 1, color: colors.text, fontSize: 16, minHeight: 50, paddingHorizontal: spacing.md },
  passwordInput: { paddingRight: 56 },
  visibilityButton: { alignItems: 'center', height: 48, justifyContent: 'center', position: 'absolute', right: 2, width: 48 },
  inputError: { borderColor: colors.danger },
  error: { color: colors.danger, fontSize: 13 },
});
