import { Brand } from '@/components/cartfrican-screen';
import { useAuth } from '@/features/auth/auth-provider';
import { Redirect } from 'expo-router';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

export default function Index() {
  const { hydrating, device, tokens } = useAuth();
  if (hydrating) return <View style={styles.loading}><ActivityIndicator color={Brand.brand} size="large" /></View>;
  if (!device) return <Redirect href="/activate" />;
  if (!tokens) return <Redirect href="/login" />;
  return <Redirect href="/home" />;
}
const styles = StyleSheet.create({ loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: Brand.canvas } });
