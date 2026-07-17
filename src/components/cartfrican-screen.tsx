import { PropsWithChildren } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export const Brand = { ink: '#10231d', brand: '#ed5a2a', canvas: '#f5f4ef', mint: '#bcebd3', muted: '#66736f', white: '#ffffff', danger: '#9b3212' } as const;

export function CartfricanScreen({ children }: PropsWithChildren) {
  return <SafeAreaView style={styles.safe}><KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}><ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">{children}</ScrollView></KeyboardAvoidingView></SafeAreaView>;
}
export function Wordmark() {
  return <Text accessibilityRole="header" style={styles.wordmark}>Cartfrican<Text style={styles.dot}>.</Text></Text>;
}
export function Eyebrow({ children }: PropsWithChildren) { return <Text style={styles.eyebrow}>{children}</Text>; }
export function FieldError({ children }: PropsWithChildren) { return <Text accessibilityRole="alert" style={styles.fieldError}>{children}</Text>; }
export function Notice({ children }: PropsWithChildren) { return <View style={styles.notice}><Text style={styles.noticeText}>{children}</Text></View>; }

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Brand.canvas }, flex: { flex: 1 }, content: { flexGrow: 1, padding: 24, paddingBottom: 44 },
  wordmark: { color: Brand.ink, fontSize: 24, fontWeight: '900', letterSpacing: -1 }, dot: { color: Brand.brand },
  eyebrow: { color: Brand.brand, fontSize: 12, fontWeight: '900', letterSpacing: 1.5, textTransform: 'uppercase' },
  fieldError: { color: Brand.danger, fontSize: 12, marginTop: 5 }, notice: { backgroundColor: '#fff0eb', borderRadius: 12, padding: 12 }, noticeText: { color: Brand.danger, fontSize: 13, lineHeight: 19 },
});
