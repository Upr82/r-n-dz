import { Text, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Fonts } from '@/tokens';
import { Link } from 'expo-router';

export default function UnmatchedCustom() {
  return (
    <SafeAreaView
      edges={['top', 'left', 'right']} // без 'bottom', чтобы фон ушёл под индикатор
      style={styles.container}
    >
      <View style={styles.content}>
        <Text style={styles.text}>Страница не найдена</Text>
        <Link href={'/'}>
          <Text style={styles.link}>На главную</Text>
        </Link>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 35,
    gap: 50,
  },
  text: {
    color: Colors.grayDark,
    textAlign: 'center',
    fontSize: Fonts.fz18,
    fontFamily: Fonts.regular,
  },
  link: {
    color: Colors.orange,
    fontSize: Fonts.fz18,
    fontFamily: Fonts.semibold,
    textAlign: 'center',
  },
});
