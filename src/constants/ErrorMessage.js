import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, FONTS } from '../constants/colors';

export default function ErrorMessage({ message, onRetry }) {
  return (
    <View style={styles.box}>
      <Text style={styles.emoji}>🐾</Text>
      <Text style={styles.text}>{message}</Text>
      {onRetry && (
        <TouchableOpacity style={styles.btn} onPress={onRetry} activeOpacity={0.8}>
          <Text style={styles.btnText}>Retry</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: COLORS.bg },
  emoji: { fontSize: 48, marginBottom: 12 },
  text: { fontFamily: FONTS.bold, color: COLORS.danger, textAlign: 'center', marginBottom: 20, fontSize: 16 },
  btn: { backgroundColor: COLORS.yellow, paddingHorizontal: 28, paddingVertical: 12, borderRadius: 999 },
  btnText: { fontFamily: FONTS.black, color: COLORS.greenDark, fontSize: 15 },
});