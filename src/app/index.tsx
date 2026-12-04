import { StyleSheet, View, Text, Image, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Fonts } from '../tokens';
import { Button } from '../components/button/button';
import { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  // const animatedText = useRef(new Animated.Value(-74)).current;
  const [animatedText] = useState(() => new Animated.Value(-74));

  const router = useRouter();

  useEffect(() => {
    const animeFunc = Animated.timing(animatedText, {
      toValue: 0,
      duration: 3000,
      useNativeDriver: true,
    });

    animeFunc.start();

    return () => animeFunc.stop();
  }, [animatedText]);

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.container}>
      <View style={styles.imageContainer}>
        <Image style={styles.image} source={require('../../assets/main_img.png')} />
      </View>
      <View style={styles.content}>
        <Animated.Text style={{ ...styles.title, transform: [{ translateY: animatedText }] }}>
          Одно из самых вкусных кофе в городе!
        </Animated.Text>
        <Text style={styles.text}>Свежие зёрна, настоящая арабика и бережная обжарка</Text>
        <Button title="Начать" onPressIn={() => router.navigate('/catalog')} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
    alignItems: 'center',
  },
  content: {
    paddingHorizontal: 30,
    marginBottom: 9,
    marginTop: 'auto',
  },
  title: {
    fontFamily: Fonts.semibold,
    fontSize: Fonts.fz34,
    lineHeight: 44,
    textAlign: 'center',
    color: Colors.white,
  },
  text: {
    marginTop: 8,
    marginBottom: 24,
    fontFamily: Fonts.regular,
    fontSize: Fonts.fz14,
    lineHeight: 24,
    textAlign: 'center',
    color: Colors.gray,
  },
  imageContainer: {
    position: 'absolute',
    bottom: '33%',
    flex: 1,
  },
  image: {
    resizeMode: 'contain',
  },
});
