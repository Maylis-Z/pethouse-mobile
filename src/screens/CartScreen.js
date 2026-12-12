import { useState } from 'react';
import { View, Text, Image, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, FONTS } from '../constants/colors';
import { formatPrice } from '../constants/format';
import { imageUrl } from '../api/client';
import { useCart } from '../context/CartContext';

function CartImage({ product }) {
  const [failed, setFailed] = useState(false);
  return (
    <View style={styles.imageBox}>
      {failed || !product.image ? (
        <Text style={{ fontSize: 30 }}>🐾</Text>
      ) : (
        <Image
          source={{ uri: imageUrl(product.image) }}
          style={styles.image}
          resizeMode="contain"
          onError={() => setFailed(true)}
        />
      )}
    </View>
  );
}

export default function CartScreen({ navigation }) {
  const { items, count, total, increaseQty, decreaseQty, removeFromCart, clearCart } = useCart();

  const goShopping = () => navigation.navigate('Products');

  if (items.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={{ fontSize: 56 }}>🛒</Text>
        <Text style={styles.emptyTitle}>Your cart is empty!</Text>
        <Text style={styles.emptyText}>Let's find something for your little friends.</Text>
        <TouchableOpacity style={styles.yellowBtn} onPress={goShopping} activeOpacity={0.85}>
          <Text style={styles.yellowBtnText}>Continue shopping</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Your Cart 🐾</Text>
        <Text style={styles.headerSub}>{count} items in your bag</Text>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => String(item.product.id ?? item.product._id)}
        contentContainerStyle={{ paddingHorizontal: 16 }}
        renderItem={({ item }) => {
          const id = item.product.id ?? item.product._id;
          return (
            <View style={styles.row}>
              <CartImage product={item.product} />

              <View style={styles.info}>
                <Text style={styles.name} numberOfLines={2}>{item.product.name}</Text>
                <Text style={styles.unitPrice}>{formatPrice(item.product.price)}</Text>
                <View style={styles.qtyChip}>
                  <TouchableOpacity style={styles.qtyBtn} onPress={() => decreaseQty(id)}>
                    <Text style={styles.qtyBtnText}>−</Text>
                  </TouchableOpacity>
                  <Text style={styles.qty}>{item.qty}</Text>
                  <TouchableOpacity style={styles.qtyBtn} onPress={() => increaseQty(id)}>
                    <Text style={styles.qtyBtnText}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.end}>
                <Text style={styles.lineTotal}>{formatPrice(item.product.price * item.qty)}</Text>
                <TouchableOpacity onPress={() => removeFromCart(id)}>
                  <Text style={styles.remove}>Remove</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
      />

      <View style={styles.footer}>
        <TouchableOpacity onPress={clearCart} style={{ alignSelf: 'flex-end' }}>
          <Text style={styles.clear}>Clear cart</Text>
        </TouchableOpacity>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Subtotal</Text>
          <Text style={styles.totalValue}>{formatPrice(total)}</Text>
        </View>
        <TouchableOpacity
          style={styles.yellowBtn}
          onPress={() => navigation.navigate('Checkout')}
          activeOpacity={0.85}
        >
          <Text style={styles.yellowBtnText}>Checkout · {formatPrice(total)}</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={goShopping} style={styles.linkBtn}>
          <Text style={styles.linkText}>Continue shopping</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.cartBg },
  header: {
    backgroundColor: COLORS.cartHeaderBg, paddingHorizontal: 22, paddingVertical: 18,
    borderBottomWidth: 1, borderBottomColor: '#f1e3b7',
  },
  headerTitle: { fontFamily: FONTS.title, fontSize: 26, color: COLORS.greenDark },
  headerSub: { fontFamily: FONTS.body, color: COLORS.muted, fontSize: 14 },
  row: {
    flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 16,
    borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  imageBox: {
    width: 68, height: 68, borderRadius: 16, backgroundColor: COLORS.cartImageBg,
    justifyContent: 'center', alignItems: 'center', overflow: 'hidden',
  },
  image: { width: '100%', height: '100%' },
  info: { flex: 1 },
  name: { fontFamily: FONTS.bold, color: COLORS.greenDark, fontSize: 15 },
  unitPrice: { fontFamily: FONTS.body, color: COLORS.muted, fontSize: 13, marginTop: 2, marginBottom: 8 },
  qtyChip: {
    flexDirection: 'row', alignItems: 'center', gap: 12, alignSelf: 'flex-start',
    backgroundColor: COLORS.cartChipBg, paddingHorizontal: 6, paddingVertical: 4, borderRadius: 999,
  },
  qtyBtn: {
    width: 26, height: 26, borderRadius: 13, backgroundColor: COLORS.yellow,
    justifyContent: 'center', alignItems: 'center',
  },
  qtyBtnText: { fontFamily: FONTS.black, color: COLORS.greenDark, fontSize: 16, lineHeight: 20 },
  qty: { fontFamily: FONTS.black, fontSize: 14, minWidth: 14, textAlign: 'center', color: COLORS.text },
  end: { alignItems: 'flex-end', gap: 12 },
  lineTotal: { fontFamily: FONTS.black, color: COLORS.greenDark, fontSize: 14 },
  remove: { fontFamily: FONTS.black, color: COLORS.danger, fontSize: 12 },
  footer: {
    backgroundColor: COLORS.cartFooterBg, padding: 20, borderTopWidth: 1, borderTopColor: '#eee3c5',
  },
  clear: { fontFamily: FONTS.black, color: COLORS.danger, fontSize: 13 },
  totalRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingVertical: 14, marginTop: 8, borderTopWidth: 1, borderTopColor: '#e9dfc7',
  },
  totalLabel: { fontFamily: FONTS.semi, color: COLORS.greenDark, fontSize: 16 },
  totalValue: { fontFamily: FONTS.black, color: COLORS.greenDark, fontSize: 22 },
  yellowBtn: { backgroundColor: COLORS.yellow, borderRadius: 999, paddingVertical: 15, paddingHorizontal: 28, alignItems: 'center' },
  yellowBtnText: { fontFamily: FONTS.black, color: COLORS.greenDark, fontSize: 15 },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: COLORS.cartBg },
  emptyTitle: { fontFamily: FONTS.title, fontSize: 22, color: COLORS.greenDark, marginTop: 12 },
  emptyText: { fontFamily: FONTS.body, color: COLORS.muted, marginTop: 6, marginBottom: 22, textAlign: 'center' },
  linkBtn: { alignItems: 'center', paddingTop: 14 },
  linkText: { fontFamily: FONTS.black, color: COLORS.greenDark, fontSize: 14 },
});