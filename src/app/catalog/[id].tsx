import { StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Fonts } from '@/tokens';
import { useLocalSearchParams } from 'expo-router';

export default function Product() {
  const { id } = useLocalSearchParams();
  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.container}>
      <Text style={styles.title}>Продукт № {id}</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: Fonts.semibold,
    fontSize: Fonts.fz34,
    lineHeight: 44,
    textAlign: 'center',
    color: Colors.white,
  },
});
