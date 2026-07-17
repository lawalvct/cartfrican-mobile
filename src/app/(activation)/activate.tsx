import { Brand, CartfricanScreen, Eyebrow, FieldError, Notice, Wordmark } from '@/components/cartfrican-screen';
import { useAuth } from '@/features/auth/auth-provider';
import { formatActivationCode } from '@/features/activation/activation-code';
import { friendlyError } from '@/api/errors';
import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { z } from 'zod';

const schema = z.object({ code: z.string().regex(/^\d{4}-\d{4}$/, 'Enter the eight-digit code shown by your vendor administrator.') });
type Values = z.infer<typeof schema>;

export default function ActivateScreen() {
  const { activate } = useAuth();
  const form = useForm<Values>({ resolver: zodResolver(schema), defaultValues: { code: '' } });
  async function submit(values: Values) {
    try { await activate(values.code); router.replace('/login'); }
    catch (error) { form.setError('root', { message: friendlyError(error) }); }
  }
  return <CartfricanScreen><Wordmark /><View style={styles.hero}><Eyebrow>Secure device setup</Eyebrow><Text style={styles.title}>Activate this register.</Text><Text style={styles.copy}>Ask a vendor owner or branch manager to issue a short-lived activation code for this device.</Text></View><View style={styles.card}>
    <Text style={styles.label}>Activation code</Text><Controller control={form.control} name="code" render={({ field }) => <TextInput accessibilityLabel="Activation code" autoCapitalize="none" keyboardType="number-pad" maxLength={9} onBlur={field.onBlur} onChangeText={(value) => field.onChange(formatActivationCode(value))} placeholder="0000-0000" placeholderTextColor="#98a29f" style={styles.codeInput} value={field.value} />} />
    {form.formState.errors.code && <FieldError>{form.formState.errors.code.message}</FieldError>}{form.formState.errors.root && <Notice>{form.formState.errors.root.message}</Notice>}
    <Pressable accessibilityRole="button" disabled={form.formState.isSubmitting} onPress={form.handleSubmit(submit)} style={({ pressed }) => [styles.button, pressed && styles.pressed, form.formState.isSubmitting && styles.disabled]}><Text style={styles.buttonText}>{form.formState.isSubmitting ? 'Activating…' : 'Activate device'}</Text></Pressable>
    <Text style={styles.privacy}>The code is used once and stored by the server only as a secure hash.</Text>
  </View></CartfricanScreen>;
}
const styles = StyleSheet.create({ hero: { marginTop: 64, gap: 14 }, title: { color: Brand.ink, fontSize: 48, fontWeight: '900', letterSpacing: -2.4, lineHeight: 49 }, copy: { color: Brand.muted, fontSize: 17, lineHeight: 25 }, card: { gap: 14, marginTop: 34, padding: 20, borderRadius: 24, backgroundColor: Brand.white, shadowColor: Brand.ink, shadowOpacity: .08, shadowRadius: 30, elevation: 3 }, label: { color: Brand.ink, fontSize: 13, fontWeight: '800' }, codeInput: { borderWidth: 1, borderColor: '#cfd5d2', borderRadius: 16, padding: 16, color: Brand.ink, fontSize: 28, fontWeight: '800', letterSpacing: 5, textAlign: 'center' }, button: { alignItems: 'center', borderRadius: 999, backgroundColor: Brand.ink, padding: 16, marginTop: 4 }, buttonText: { color: Brand.white, fontSize: 15, fontWeight: '800' }, pressed: { opacity: .85 }, disabled: { opacity: .55 }, privacy: { color: Brand.muted, fontSize: 12, lineHeight: 18, textAlign: 'center' } });
