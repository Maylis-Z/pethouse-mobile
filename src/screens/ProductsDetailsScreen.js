import { useCallback, useEffect, useRef, useState } from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, FONTS } from '../constants/colors';
import { formatPrice } from '../constants/format';
import { fetchProductById } from '../api/products';
import { getErrorMessage, imageUrl } from '../api/client';
import { useCart } from '../context/CartContext';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage.js';

const placeholders = { dog: '🐶', cat: '🐱', bird: '🐦', rabbit: '🐰', fish: '🐟' };

export default function ProductDetailsScreen({ route, navigation }) {
  const { productId } = route.params;
  const { addToCart } = useCart();
  const insets = useSafeAreaInsets();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [added, setAdded] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await fetchProductById(productId);
      setProduct(data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [productId]);

  useEffect(() => { load(); }, [load]);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} onRetry={load} />;
  if (!product) return <ErrorMessage message="Product not found." />;

  const hasStock = typeof product.stock === 'number';
  const outOfStock = hasStock && product.stock <= 0;

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1500);
  };

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <View style={styles.imageBox}>
          {imgFailed || !product.image ? (
            <Text style={{ fontSize: 96 }}>{placeholders[product.animal] || '🐾'}</Text>
          ) : (
            <Image
              source={{ uri: imageUrl(product.image) }}
              style={styles.image}
              resizeMode="contain"
              onError={() => setImgFailed(true)}
            />
          )}
        </View>

        <View style={styles.body}>
          <Text style={styles.tag}>
            {[product.animal, product.type].filter(Boolean).join(', ')}
          </Text>
          <Text style={styles.name}>{product.name}</Text>
          <Text style={[styles.stock, outOfStock && { color: COLORS.danger }]}>
            {outOfStock ? 'Out of stock' : hasStock ? `${product.stock} in stock` : 'Available'}
          </Text>
          <Text style={styles.description}>{product.description}</Text>
        </View>
      </ScrollView>

      <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, 14) }]}>
        <Text style={styles.price}>{formatPrice(product.price)}</Text>
        <TouchableOpacity style={styles.cartBtn} onPress={() => navigation.navigate('Cart')}>
          <Text style={{ fontSize: 20 }}>🛒</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.btn, outOfStock && { backgroundColor: COLORS.border }]}
          onPress={handleAdd}
          disabled={outOfStock}
          activeOpacity={0.85}
        >
          <Text style={styles.btnText}>
            {outOfStock ? 'Sold out' : added ? '✓ Added' : 'Add to cart'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.white },
  imageBox: {
    aspectRatio: 1.1, backgroundColor: COLORS.limeSoft,
    justifyContent: 'center', alignItems: 'center',
  },
  image: { width: '80%', height: '80%' },
  body: { padding: 20, gap: 8 },
  tag: { fontFamily: FONTS.semi, fontSize: 13, color: COLORS.muted, textTransform: 'capitalize' },
  name: { fontFamily: FONTS.title, fontSize: 26, color: COLORS.greenDark },
  stock: { fontFamily: FONTS.bold, fontSize: 13, color: COLORS.greenDark },
  description: { fontFamily: FONTS.body, fontSize: 15, lineHeight: 23, color: COLORS.text, marginTop: 8 },
  bar: {
    flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 16, paddingTop: 12,
    borderTopWidth: 1, borderTopColor: COLORS.border, backgroundColor: COLORS.white,
  },
  price: { flex: 1, fontFamily: FONTS.black, fontSize: 20, color: COLORS.greenDark },
  cartBtn: {
    width: 50, height: 50, borderRadius: 14, borderWidth: 1, borderColor: COLORS.border,
    justifyContent: 'center', alignItems: 'center',
  },
  btn: {
    height: 50, paddingHorizontal: 24, borderRadius: 14, backgroundColor: COLORS.yellow,
    justifyContent: 'center', alignItems: 'center',
  },
  btnText: { fontFamily: FONTS.black, fontSize: 15, color: COLORS.greenDark },
});