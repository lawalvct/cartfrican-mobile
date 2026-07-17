import { friendlyError } from '@/api/errors';
import { Brand, CartfricanScreen, Eyebrow, FieldError, Notice, Wordmark } from '@/components/cartfrican-screen';
import { useAuth } from '@/features/auth/auth-provider';
import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { z } from 'zod';

const schema = z.object({ email: z.email('Enter a valid email address.'), password: z.string().min(8, 'Password must contain at least 8 characters.') });
type Values = z.infer<typeof schema>;

export default function LoginScreen() {
  const { device, login } = useAuth();
  const form = useForm<Values>({ resolver: zodResolver(schema), defaultValues: { email: '', password: '' } });
  async function submit(values: Values) { try { await login(values.email, values.password); router.replace('/home'); } catch (error) { form.setError('root', { message: friendlyError(error) }); } }
  return <CartfricanScreen><Wordmark /><View style={styles.hero}><Eyebrow>Device active</Eyebrow><Text style={styles.title}>Sign in to start selling.</Text><Text style={styles.copy}>{device?.device_name ?? 'This register'} is linked to {device?.branch?.name ?? 'your branch'}. Use an authorized staff account.</Text></View><View style={styles.card}>
    <Text style={styles.label}>Email address</Text><Controller control={form.control} name="email" render={({ field }) => <TextInput accessibilityLabel="Email address" autoCapitalize="none" autoComplete="email" keyboardType="email-address" onBlur={field.onBlur} onChangeText={field.onChange} style={styles.input} value={field.value} />} />{form.formState.errors.email && <FieldError>{form.formState.errors.email.message}</FieldError>}
    <Text style={styles.label}>Password</Text><Controller control={form.control} name="password" render={({ field }) => <TextInput accessibilityLabel="Password" autoCapitalize="none" autoComplete="current-password" onBlur={field.onBlur} onChangeText={field.onChange} secureTextEntry style={styles.input} value={field.value} />} />{form.formState.errors.password && <FieldError>{form.formState.errors.password.message}</FieldError>}
    {form.formState.errors.root && <Notice>{form.formState.errors.root.message}</Notice>}<Pressable accessibilityRole="button" disabled={form.formState.isSubmitting} onPress={form.handleSubmit(submit)} style={({ pressed }) => [styles.button, pressed && styles.pressed, form.formState.isSubmitting && styles.disabled]}><Text style={styles.buttonText}>{form.formState.isSubmitting ? 'Signing in…' : 'Sign in securely'}</Text></Pressable>
  </View></CartfricanScreen>;
}
const styles = StyleSheet.create({ hero: { marginTop: 60, gap: 14 }, title: { color: Brand.ink, fontSize: 46, fontWeight: '900', letterSpacing: -2.2, lineHeight: 48 }, copy: { color: Brand.muted, fontSize: 17, lineHeight: 25 }, card: { gap: 10, marginTop: 30, padding: 20, borderRadius: 24, backgroundColor: Brand.white, shadowColor: Brand.ink, shadowOpacity: .08, shadowRadius: 30, elevation: 3 }, label: { color: Brand.ink, fontSize: 13, fontWeight: '800', marginTop: 4 }, input: { borderWidth: 1, borderColor: '#cfd5d2', borderRadius: 14, padding: 15, color: Brand.ink, fontSize: 16 }, button: { alignItems: 'center', borderRadius: 999, backgroundColor: Brand.ink, padding: 16, marginTop: 10 }, buttonText: { color: Brand.white, fontSize: 15, fontWeight: '800' }, pressed: { opacity: .85 }, disabled: { opacity: .55 } });
