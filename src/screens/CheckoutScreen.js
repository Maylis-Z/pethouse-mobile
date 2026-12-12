import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from 'react-native';
import { COLORS, FONTS, SHADOW } from '../constants/colors';
import { formatPrice } from '../constants/format';
import { useCart } from '../context/CartContext';
import { submitOrder } from '../api/orders';

function Input({ label, error, multiline, ...props }) {
  const [focused, setFocused] = useState(false);
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        placeholderTextColor="#9aa496"
        {...props}
        multiline={multiline}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={[
          styles.input,
          multiline && styles.textarea,
          focused && styles.inputFocused,
          !!error && styles.inputError,
        ]}
      />
      {!!error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

const newOrderId = () => 'PH-' + Date.now().toString(36).toUpperCase().slice(-6);

export default function CheckoutScreen({ navigation }) {
  const { items, count, total, clearCart } = useCart();

  const [form, setForm] = useState({
    name: '', phone: '', email: '', city: '', address: '', notes: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [doneId, setDoneId] = useState(null);

  const set = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = 'Please enter your full name.';
    if (form.phone.replace(/\D/g, '').length < 8) e.phone = 'Enter a valid phone number.';
    if (form.email.trim() && !/^\S+@\S+\.\S+$/.test(form.email.trim()))
      e.email = 'Enter a valid email or leave it empty.';
    if (!form.city.trim()) e.city = 'Please enter your city.';
    if (form.address.trim().length < 5) e.address = 'Please enter your delivery address.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (loading || !validate()) return;
    setSubmitError('');
    setLoading(true);
    const orderId = newOrderId();
    try {
      await submitOrder({
        orderId,
        customer: {
          name: form.name.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          city: form.city.trim(),
          address: form.address.trim(),
          notes: form.notes.trim(),
        },
        items: items.map((i) => ({
          id: i.product.id ?? i.product._id,
          name: i.product.name,
          price: i.product.price,
          qty: i.qty,
        })),
        count,
        total,
      });
      clearCart();
      setDoneId(orderId);
    } catch (err) {
      setSubmitError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // ---------- Success ----------
  if (doneId) {
    return (
      <View style={styles.center}>
        <Text style={{ fontSize: 64 }}></Text>
        <Text style={styles.doneTitle}>Order received!</Text>
        <Text style={styles.doneText}>
          Thank you {form.name.split(' ')[0]}. We will contact you on soon to confirm
          your delivery.
        </Text>
        <View style={styles.idChip}>
          <Text style={styles.idText}>Order {doneId}</Text>
        </View>
        <TouchableOpacity
          style={styles.yellowBtn}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('Products')}
        >
          <Text style={styles.yellowBtnText}>Back to shop</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // ---------- Nothing to order ----------
  if (items.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={{ fontSize: 56 }}>🛒</Text>
        <Text style={styles.doneTitle}>Your cart is empty</Text>
        <TouchableOpacity
          style={[styles.yellowBtn, { marginTop: 20 }]}
          onPress={() => navigation.navigate('Products')}
        >
          <Text style={styles.yellowBtnText}>Browse products</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // ---------- Form ----------
  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: COLORS.bg }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Delivery details</Text>
        <Text style={styles.subtitle}>Tell us where to bring your order.</Text>

        <View style={styles.card}>
          <Input
            label="Full name"
            placeholder="Your name"
            autoCapitalize="words"
            autoComplete="name"
            returnKeyType="next"
            value={form.name}
            onChangeText={set('name')}
            error={errors.name}
          />
          <Input
            label="Phone number"
            placeholder="0555 12 34 56"
            keyboardType="phone-pad"
            autoComplete="tel"
            value={form.phone}
            onChangeText={set('phone')}
            error={errors.phone}
          />
          <Input
            label="Email (optional)"
            placeholder="you@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="email"
            value={form.email}
            onChangeText={set('email')}
            error={errors.email}
          />
          <Input
            label="City"
            placeholder="Your city"
            autoCapitalize="words"
            value={form.city}
            onChangeText={set('city')}
            error={errors.city}
          />
          <Input
            label="Delivery address"
            placeholder="Street, building, landmark"
            multiline
            value={form.address}
            onChangeText={set('address')}
            error={errors.address}
          />
          <Input
            label="Notes (optional)"
            placeholder="Anything we should know?"
            multiline
            value={form.notes}
            onChangeText={set('notes')}
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Order summary</Text>
          {items.map((i) => (
            <View key={String(i.product.id ?? i.product._id)} style={styles.sumRow}>
              <Text style={styles.sumName} numberOfLines={1}>
                {i.qty} × {i.product.name}
              </Text>
              <Text style={styles.sumPrice}>{formatPrice(i.product.price * i.qty)}</Text>
            </View>
          ))}
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>{formatPrice(total)}</Text>
          </View>
          <View style={styles.payChip}>
            <Text style={styles.payText}>💵 Payment on delivery</Text>
          </View>
        </View>

        {!!submitError && (
          <View style={styles.submitError}>
            <Text style={styles.submitErrorText}>{submitError}</Text>
          </View>
        )}

        <TouchableOpacity
          style={[styles.yellowBtn, loading && { opacity: 0.6 }]}
          onPress={handleSubmit}
          disabled={loading}
          activeOpacity={0.85}
        >
          {loading ? (
            <ActivityIndicator color={COLORS.greenDark} />
          ) : (
            <Text style={styles.yellowBtnText}>Place order · {formatPrice(total)}</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  scroll: { padding: 16, paddingBottom: 40, gap: 16 },
  title: { fontFamily: FONTS.title, fontSize: 28, color: COLORS.greenDark },
  subtitle: { fontFamily: FONTS.body, fontSize: 14, color: COLORS.muted, marginTop: -10 },

  card: { backgroundColor: COLORS.white, borderRadius: 24, padding: 16, gap: 14, ...SHADOW },

  field: { gap: 6 },
  label: { fontFamily: FONTS.black, fontSize: 13, color: COLORS.text },
  input: {
    minHeight: 50, borderRadius: 14, borderWidth: 1.5, borderColor: COLORS.border,
    backgroundColor: COLORS.bg, paddingHorizontal: 14, fontFamily: FONTS.body,
    fontSize: 15, color: COLORS.text,
  },
  textarea: { minHeight: 80, paddingTop: 12, textAlignVertical: 'top' },
  inputFocused: { borderColor: COLORS.greenDark, backgroundColor: COLORS.white },
  inputError: { borderColor: COLORS.danger },
  errorText: { fontFamily: FONTS.body, fontSize: 12, color: COLORS.danger },

  sectionTitle: { fontFamily: FONTS.title, fontSize: 20, color: COLORS.greenDark },
  sumRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  sumName: { flex: 1, fontFamily: FONTS.body, fontSize: 14, color: COLORS.text },
  sumPrice: { fontFamily: FONTS.black, fontSize: 14, color: COLORS.greenDark },
  totalRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingTop: 12, borderTopWidth: 1, borderTopColor: COLORS.border,
  },
  totalLabel: { fontFamily: FONTS.semi, fontSize: 16, color: COLORS.greenDark },
  totalValue: { fontFamily: FONTS.black, fontSize: 22, color: COLORS.greenDark },
  payChip: {
    alignSelf: 'flex-start', backgroundColor: COLORS.successBg,
    paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999,
  },
  payText: { fontFamily: FONTS.bold, fontSize: 13, color: COLORS.greenDark },

  submitError: { backgroundColor: '#fff4ef', borderRadius: 14, padding: 12 },
  submitErrorText: { fontFamily: FONTS.body, fontSize: 14, color: COLORS.danger },

  yellowBtn: {
    backgroundColor: COLORS.yellow, borderRadius: 999, height: 56,
    paddingHorizontal: 28, alignItems: 'center', justifyContent: 'center',
  },
  yellowBtnText: { fontFamily: FONTS.black, color: COLORS.greenDark, fontSize: 16 },

  center: {
    flex: 1, justifyContent: 'center', alignItems: 'center',
    padding: 24, backgroundColor: COLORS.cartBg,
  },
  doneTitle: { fontFamily: FONTS.title, fontSize: 26, color: COLORS.greenDark, marginTop: 12 },
  doneText: {
    fontFamily: FONTS.body, fontSize: 15, lineHeight: 22, color: COLORS.muted,
    textAlign: 'center', marginTop: 8,
  },
  idChip: {
    backgroundColor: COLORS.cartChipBg, borderRadius: 999,
    paddingHorizontal: 16, paddingVertical: 8, marginVertical: 20,
  },
  idText: { fontFamily: FONTS.black, fontSize: 14, color: COLORS.greenDark },
});