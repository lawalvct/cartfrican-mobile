import { Brand, CartfricanScreen, Eyebrow, Wordmark } from '@/components/cartfrican-screen';
import { useAuth } from '@/features/auth/auth-provider';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function PosHomeScreen() {
  const { device, user, signOut } = useAuth();
  async function logout() { await signOut(); router.replace('/login'); }
  return <CartfricanScreen><View style={styles.header}><Wordmark /><Pressable accessibilityRole="button" onPress={() => void logout()}><Text style={styles.signOut}>Sign out</Text></Pressable></View><View style={styles.hero}><Eyebrow>Smart POS</Eyebrow><Text style={styles.title}>Good day, {user?.profile.first_name ?? 'operator'}.</Text><Text style={styles.copy}>{device?.branch?.name} · {device?.register?.name}</Text></View>
    <View style={styles.statusCard}><View><Text style={styles.statusLabel}>Device status</Text><Text style={styles.statusValue}>Active</Text></View><View style={styles.pulse} /></View>
    <View style={styles.grid}><View style={styles.tile}><Text style={styles.tileNumber}>0</Text><Text style={styles.tileLabel}>Pending sync</Text></View><View style={styles.tile}><Text style={styles.tileNumber}>—</Text><Text style={styles.tileLabel}>Current shift</Text></View></View>
    <View style={styles.empty}><Text style={styles.emptyTitle}>Register ready</Text><Text style={styles.emptyCopy}>Catalogue download and offline selling arrive in the next implementation phase. Device activation and operator authorization are connected now.</Text></View>
  </CartfricanScreen>;
}
const styles = StyleSheet.create({ header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, signOut: { color: Brand.brand, fontSize: 14, fontWeight: '800' }, hero: { marginTop: 52, gap: 12 }, title: { color: Brand.ink, fontSize: 44, fontWeight: '900', letterSpacing: -2.2, lineHeight: 47 }, copy: { color: Brand.muted, fontSize: 16 }, statusCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 30, borderRadius: 22, backgroundColor: Brand.ink, padding: 22 }, statusLabel: { color: '#aebbb6', fontSize: 12, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1 }, statusValue: { color: Brand.white, fontSize: 26, fontWeight: '900', marginTop: 5 }, pulse: { width: 14, height: 14, borderRadius: 7, backgroundColor: '#52dc8d' }, grid: { flexDirection: 'row', gap: 12, marginTop: 12 }, tile: { flex: 1, borderRadius: 20, backgroundColor: Brand.white, padding: 20 }, tileNumber: { color: Brand.ink, fontSize: 32, fontWeight: '900' }, tileLabel: { color: Brand.muted, fontSize: 12, marginTop: 4 }, empty: { borderWidth: 1, borderStyle: 'dashed', borderColor: '#c6cfcb', borderRadius: 22, padding: 22, marginTop: 22 }, emptyTitle: { color: Brand.ink, fontSize: 18, fontWeight: '900' }, emptyCopy: { color: Brand.muted, fontSize: 14, lineHeight: 21, marginTop: 8 } });
