import { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, FONTS, SHADOW } from '../constants/colors';
import { formatPrice } from '../constants/format';
import { imageUrl } from '../api/client';
import { useCart } from '../context/CartContext';

const placeholders = { dog: '🐶', cat: '🐱', bird: '🐦', rabbit: '🐰', fish: '🐟' };

export default function ProductCard({ product, onPress, width }) {
  const { addToCart } = useCart();
  const [imgFailed, setImgFailed] = useState(false);
  const [added, setAdded] = useState(false);
  const outOfStock = product.stock <= 0;

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 1200);
    return () => clearTimeout(timer);
  }, [added]);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
  };

  return (
    <TouchableOpacity style={[styles.card, { width }]} onPress={onPress} activeOpacity={0.9}>
      <View style={styles.imageBox}>
        {imgFailed || !product.image ? (
          <Text style={{ fontSize: 48 }}>{placeholders[product.animal] || '🐾'}</Text>
        ) : (
          <Image
            source={{ uri: imageUrl(product.image) }}
            style={styles.image}
            resizeMode="contain"
            onError={() => setImgFailed(true)}
          />
        )}
      </View>

      <Text style={styles.name} numberOfLines={2}>{product.name}</Text>

      <View style={styles.footer}>
        <Text style={styles.price} numberOfLines={1} adjustsFontSizeToFit>
          {formatPrice(product.price)}
        </Text>
        <TouchableOpacity
          style={[styles.add, outOfStock && styles.addDisabled]}
          onPress={handleAdd}
          disabled={outOfStock}
          hitSlop={8}
          accessibilityLabel={outOfStock ? 'Out of stock' : 'Add to cart'}
        >
          <Text style={styles.addText}>{outOfStock ? '✕' : added ? '✓' : '+'}</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: COLORS.white, borderRadius: 18, padding: 10, ...SHADOW },
  imageBox: {
    aspectRatio: 1, borderRadius: 12, backgroundColor: COLORS.limeSoft,
    justifyContent: 'center', alignItems: 'center',
  },
  image: { width: '85%', height: '85%' },
  name: {
    fontFamily: FONTS.bold, fontSize: 14, lineHeight: 18, minHeight: 36,
    color: COLORS.text, marginTop: 8,
  },
  footer: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 8 },
  price: { flex: 1, fontFamily: FONTS.black, fontSize: 15, color: COLORS.greenDark },
  add: {
    width: 34, height: 34, borderRadius: 17, backgroundColor: COLORS.yellow,
    justifyContent: 'center', alignItems: 'center',
  },
  addDisabled: { backgroundColor: COLORS.border },
  addText: { fontFamily: FONTS.black, fontSize: 18, color: COLORS.greenDark },
});