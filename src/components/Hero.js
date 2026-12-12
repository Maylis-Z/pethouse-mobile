import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, FONTS } from '../constants/colors';
import { imageUrl } from '../api/client';

export default function Hero({ onShopPress }) {
  return (
    <View style={styles.hero}>
      <View style={styles.content}>
        <Text style={styles.h1}>
          Happy pets <Text style={styles.accent}>happy home</Text>
        </Text>
        <Text style={styles.p}>
          Discover everything they need to feel loved, happy and cared for.
        </Text>
        <TouchableOpacity style={styles.btn} onPress={onShopPress} activeOpacity={0.85}>
          <Text style={styles.btnText}>Shop now</Text>
        </TouchableOpacity>
      </View>
      <Image
        source={{ uri: imageUrl('/images/hero.png') }}
        style={styles.image}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { backgroundColor: COLORS.heroCream, alignItems: 'center', paddingTop: 12 },
  content: { alignItems: 'center', paddingHorizontal: 20 },
  h1: {
    fontFamily: FONTS.title, fontSize: 34, lineHeight: 38, color: COLORS.greenDark,
    textTransform: 'uppercase', textAlign: 'center',
  },
  accent: { color: COLORS.lime },
  p: {
    fontFamily: FONTS.body, fontSize: 15, color: COLORS.muted, textAlign: 'center',
    marginTop: 8, marginBottom: 16, maxWidth: 320,
  },
  btn: { backgroundColor: COLORS.yellow, paddingHorizontal: 32, paddingVertical: 13, borderRadius: 999 },
  btnText: {
    fontFamily: FONTS.black, color: COLORS.greenDark, textTransform: 'uppercase',
    letterSpacing: 0.5, fontSize: 14,
  },
  image: { width: '100%', height: 230, marginTop: 8 },
});