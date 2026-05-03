import { useState, useRef, useEffect } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator,
  Animated, Dimensions,
} from 'react-native';
import { Link } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '@/stores/auth-store';
import { loginSchema, type LoginFormData } from '@/schemas/auth';
import { colors, spacing, radius, fontSize, fontWeight, shadow } from '@/theme';

const { width } = Dimensions.get('window');

export default function LoginScreen() {
  const { login, isLoading } = useAuthStore();
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);

  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const logoScale = useRef(new Animated.Value(0.5)).current;
  const cardSlide = useRef(new Animated.Value(50)).current;
  const cardFade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(logoScale, {
        toValue: 1,
        friction: 6,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(cardSlide, {
        toValue: 0,
        duration: 700,
        delay: 200,
        useNativeDriver: true,
      }),
      Animated.timing(cardFade, {
        toValue: 1,
        duration: 700,
        delay: 200,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const { control, handleSubmit, formState: { errors } } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (data: LoginFormData) => {
    setError('');
    try {
      await login(data.email, data.password);
    } catch (err: any) {
      const status = err?.response?.status;
      const detail = err?.response?.data?.detail;

      if (err?.code === 'ECONNABORTED') {
        setError('Request timed out. Make sure the backend server is running.');
      } else if (status === 401) {
        setError('Incorrect email or password. Please try again.');
      } else if (status === 403) {
        setError('This account has been deactivated. Contact support.');
      } else if (!err?.response) {
        setError('Cannot connect to server. Make sure the backend is running.');
      } else if (detail && typeof detail === 'string') {
        setError(detail);
      } else {
        setError('Something went wrong. Please try again later.');
      }
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Decorative top bar */}
          <View style={styles.topDecor}>
            <View style={styles.decorLine} />
          </View>

          {/* Header */}
          <Animated.View style={[
            styles.header,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}>
            <Animated.View style={[
              styles.logoContainer,
              { transform: [{ scale: logoScale }] },
            ]}>
              <View style={styles.logoInner}>
                <Ionicons name="home" size={32} color={colors.white} />
              </View>
            </Animated.View>
            <Text style={styles.brand}>Traccoon</Text>
            <Text style={styles.title}>Welcome back</Text>
            <Text style={styles.subtitle}>
              Sign in to manage your expenses
            </Text>
          </Animated.View>

          {/* Form Card */}
          <Animated.View style={[
            styles.card,
            {
              opacity: cardFade,
              transform: [{ translateY: cardSlide }],
            },
          ]}>
            {error ? (
              <View style={styles.errorBox}>
                <Ionicons name="alert-circle" size={18} color={colors.danger} />
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            {/* Email */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email address</Text>
              <Controller
                control={control}
                name="email"
                render={({ field: { onChange, onBlur, value } }) => (
                  <View style={[
                    styles.inputWrapper,
                    emailFocused && styles.inputFocused,
                    errors.email && styles.inputError,
                  ]}>
                    <View style={styles.iconContainer}>
                      <Ionicons
                        name="mail-outline"
                        size={18}
                        color={emailFocused ? colors.primary : colors.textMuted}
                      />
                    </View>
                    <TextInput
                      style={styles.input}
                      placeholder="you@email.com"
                      placeholderTextColor={colors.borderLight}
                      keyboardType="email-address"
                      autoCapitalize="none"
                      autoCorrect={false}
                      value={value}
                      onChangeText={onChange}
                      onBlur={() => { onBlur(); setEmailFocused(false); }}
                      onFocus={() => setEmailFocused(true)}
                    />
                  </View>
                )}
              />
              {errors.email && (
                <View style={styles.fieldErrorRow}>
                  <Ionicons name="warning-outline" size={12} color={colors.danger} />
                  <Text style={styles.fieldError}>{errors.email.message}</Text>
                </View>
              )}
            </View>

            {/* Password */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Password</Text>
              <Controller
                control={control}
                name="password"
                render={({ field: { onChange, onBlur, value } }) => (
                  <View style={[
                    styles.inputWrapper,
                    passwordFocused && styles.inputFocused,
                    errors.password && styles.inputError,
                  ]}>
                    <View style={styles.iconContainer}>
                      <Ionicons
                        name="lock-closed-outline"
                        size={18}
                        color={passwordFocused ? colors.primary : colors.textMuted}
                      />
                    </View>
                    <TextInput
                      style={styles.input}
                      placeholder="••••••••"
                      placeholderTextColor={colors.borderLight}
                      secureTextEntry={!showPassword}
                      value={value}
                      onChangeText={onChange}
                      onBlur={() => { onBlur(); setPasswordFocused(false); }}
                      onFocus={() => setPasswordFocused(true)}
                    />
                    <TouchableOpacity
                      onPress={() => setShowPassword(!showPassword)}
                      style={styles.eyeButton}
                      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                    >
                      <Ionicons
                        name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                        size={18}
                        color={colors.textMuted}
                      />
                    </TouchableOpacity>
                  </View>
                )}
              />
              {errors.password && (
                <View style={styles.fieldErrorRow}>
                  <Ionicons name="warning-outline" size={12} color={colors.danger} />
                  <Text style={styles.fieldError}>{errors.password.message}</Text>
                </View>
              )}
            </View>

            {/* Forgot Password */}
            <TouchableOpacity style={styles.forgotRow} activeOpacity={0.6}>
              <Text style={styles.forgotText}>Forgot password?</Text>
            </TouchableOpacity>

            {/* Submit */}
            <TouchableOpacity
              style={[styles.button, isLoading && styles.buttonDisabled]}
              onPress={handleSubmit(onSubmit)}
              disabled={isLoading}
              activeOpacity={0.8}
            >
              {isLoading ? (
                <ActivityIndicator color={colors.white} />
              ) : (
                <View style={styles.buttonContent}>
                  <Text style={styles.buttonText}>Sign In</Text>
                  <Ionicons name="arrow-forward" size={18} color={colors.white} />
                </View>
              )}
            </TouchableOpacity>

            {/* Divider */}
            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>or</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* Register link as secondary button */}
            <Link href="/(auth)/register" asChild>
              <TouchableOpacity style={styles.secondaryButton} activeOpacity={0.7}>
                <Text style={styles.secondaryButtonText}>Create an account</Text>
              </TouchableOpacity>
            </Link>
          </Animated.View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              By signing in, you agree to our{' '}
              <Text style={styles.footerLink}>Terms</Text>
              {' '}&{' '}
              <Text style={styles.footerLink}>Privacy Policy</Text>
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.primary500,
  },
  flex: { flex: 1 },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },

  // Decorative elements
  topDecor: {
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  decorLine: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.borderLight,
    opacity: 0.8,
  },

  // Header
  header: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  logoContainer: {
    marginBottom: spacing.md,
  },
  logoInner: {
    width: 72,
    height: 72,
    borderRadius: 20,
    backgroundColor: colors.primary700,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.borderLight,
    ...shadow.md,
  },
  brand: {
    fontSize: 16,
    fontWeight: fontWeight.semibold,
    color: colors.borderLight,
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: spacing.sm,
  },
  title: {
    fontSize: 28,
    fontWeight: fontWeight.bold,
    color: colors.textInverse,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: fontSize.md,
    color: colors.borderLight,
    textAlign: 'center',
  },

  // Card
  card: {
    backgroundColor: colors.primary50,
    borderRadius: 20,
    padding: spacing.lg,
    gap: spacing.md,
    ...shadow.md,
    borderWidth: 2,
    borderColor: colors.primary200,
  },

  // Error
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: 'rgba(192,57,43,0.15)',
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1.5,
    borderColor: colors.danger,
  },
  errorText: {
    flex: 1,
    fontSize: fontSize.sm,
    color: '#FF7B6F',
    lineHeight: 18,
  },

  // Input
  inputGroup: { gap: 6 },
  label: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    color: colors.textPrimary,
    marginLeft: 2,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.borderLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: Platform.OS === 'ios' ? 14 : 10,
  },
  inputFocused: {
    borderColor: colors.primary300,
    backgroundColor: colors.surfaceElevated,
    ...shadow.sm,
  },
  inputError: {
    borderColor: colors.danger,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: colors.surfaceElevated,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
  },
  input: {
    flex: 1,
    fontSize: fontSize.md,
    color: colors.textPrimary,
    paddingVertical: 0,
  },
  eyeButton: {
    padding: spacing.xs,
  },
  fieldErrorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginLeft: 2,
  },
  fieldError: {
    fontSize: fontSize.xs,
    color: colors.danger,
  },

  // Forgot password
  forgotRow: {
    alignSelf: 'flex-end',
    marginTop: -4,
  },
  forgotText: {
    fontSize: fontSize.sm,
    color: colors.primary,
    fontWeight: fontWeight.medium,
  },

  // Primary button
  button: {
    backgroundColor: colors.primary400,
    borderRadius: radius.md,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: spacing.xs,
    ...shadow.sm,
  },
  buttonDisabled: { opacity: 0.6 },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  buttonText: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.semibold,
    color: colors.textInverse,
  },

  // Divider
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.borderLight,
  },
  dividerText: {
    fontSize: fontSize.sm,
    color: colors.textMuted,
    fontWeight: fontWeight.medium,
  },

  // Secondary button
  secondaryButton: {
    borderRadius: radius.md,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: colors.borderLight,
    backgroundColor: colors.background,
  },
  secondaryButtonText: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.semibold,
    color: colors.tertiary,
  },

  // Footer
  footer: {
    alignItems: 'center',
    marginTop: spacing.xl,
    paddingHorizontal: spacing.md,
  },
  footerText: {
    fontSize: fontSize.xs,
    color: colors.borderLight,
    textAlign: 'center',
    lineHeight: 18,
  },
  footerLink: {
    color: colors.secondary,
    fontWeight: fontWeight.medium,
  },
});
