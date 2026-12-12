import { useState } from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  KeyboardAvoidingView,
  Alert,
  Platform,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useNavigation } from '@react-navigation/native';
import Svg, { Path, Ellipse, Rect, G } from 'react-native-svg';
import { Asset } from 'expo-asset';
import { COLORS, FONTS } from '../constants/colors';

const HERO = require('../../assets/hero.png');

const PAGE_BG = '#FAF6E6'; // must match the top color of hero.png
const FIELD_BG = '#F8F6EE';
const BORDER = '#EEE9DC';
const DANGER = '#BD7058';

// ---------- IMAGE CONTROLS: change these by hand ----------
const IMAGE_TOP = 1;     // space between header and image. Moves the image AND the form
const IMAGE_SHIFT = -3;   // moves ONLY the image: negative = up, positive = down
const STRIP = 0.10;      // how much of the image's green strip the panel covers
// -----------------------------------------------------------

function Logo({ size = 26 }) {
  return (
    <Svg width={size} height={size} viewBox="12 14 96 94">
      <Path d="M14 58 L60 16 L106 58 Z" fill={COLORS.yellow} />
      <Rect x="24" y="54" width="72" height="52" rx="12" fill={COLORS.yellow} />
      <G transform="translate(38 58) scale(0.44)">
        <Ellipse cx="50" cy="66" rx="24" ry="20" fill={COLORS.greenDark} />
        <Ellipse cx="22" cy="40" rx="9" ry="12" fill={COLORS.greenDark} />
        <Ellipse cx="40" cy="22" rx="9" ry="12" fill={COLORS.greenDark} />
        <Ellipse cx="60" cy="22" rx="9" ry="12" fill={COLORS.greenDark} />
        <Ellipse cx="78" cy="40" rx="9" ry="12" fill={COLORS.greenDark} />
      </G>
    </Svg>
  );
}

function BackIcon({ size = 22 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d="M15 5l-7 7 7 7"
        fill="none"
        stroke={COLORS.greenDark}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function GoogleIcon({ size = 20 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48">
      <Path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z" />
      <Path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z" />
      <Path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z" />
      <Path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z" />
    </Svg>
  );
}

export default function AuthLayout({ title, subtitle, children }) {
  const { width } = useWindowDimensions();
  const navigation = useNavigation();

  const goBack = () =>
  navigation.reset({ index: 0, routes: [{ name: 'Landing' }] });

  // keep the real proportions of hero.png
  let ratio = 2.4;
  try {
    const a = Asset.fromModule(HERO);
    if (a.width && a.height) ratio = a.width / a.height;
  } catch (e) {}
  const heroH = width / ratio;

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar style="dark" />
{/* Header: back button left, logo right */}
<View style={styles.header}>
  <TouchableOpacity
    style={styles.back}
    onPress={goBack}
    activeOpacity={0.7}
    hitSlop={8}
  >
    <BackIcon />
  </TouchableOpacity>

  <View style={styles.brandRow}>
    <Logo size={26} />
    <Text style={styles.brand}>Pet House</Text>
  </View>
</View>
 

      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Image
          source={HERO}
          resizeMode="cover"
          style={{
            width,
            height: heroH,
            marginTop: IMAGE_TOP,
            transform: [{ translateY: IMAGE_SHIFT }],
          }}
        />

        <View style={[styles.panel, { marginTop: -heroH * STRIP }]}>
          <View>
            <Text style={styles.title}>{title}</Text>
            {!!subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
          </View>
          {children}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

export function GoogleButton({ title = 'Continue with Google', onPress }) {
  return (
    <TouchableOpacity
      style={styles.google}
      activeOpacity={0.85}
      onPress={
        onPress ||
        (() => Alert.alert('Google sign-in', 'Google sign-in is not connected yet.'))
      }
    >
      <GoogleIcon />
      <Text style={styles.googleText}>{title}</Text>
    </TouchableOpacity>
  );
}

export function OrDivider({ text = 'or with email' }) {
  return (
    <View style={styles.divider}>
      <View style={styles.dividerLine} />
      <Text style={styles.dividerText}>{text}</Text>
      <View style={styles.dividerLine} />
    </View>
  );
}

export function Field({ label, hint, style, ...props }) {
  const [focused, setFocused] = useState(false);
  return (
    <View style={styles.field}>
      {!!label && <Text style={styles.label}>{label}</Text>}
      <TextInput
        placeholderTextColor="#A7ADA3"
        {...props}
        onFocus={(e) => {
          setFocused(true);
          props.onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          props.onBlur?.(e);
        }}
        style={[styles.input, focused && styles.inputFocused, style]}
      />
      {!!hint && <Text style={styles.hint}>{hint}</Text>}
    </View>
  );
}

export function PasswordField({ label, hint, ...props }) {
  const [show, setShow] = useState(false);
  const [focused, setFocused] = useState(false);
  return (
    <View style={styles.field}>
      {!!label && <Text style={styles.label}>{label}</Text>}
      <View style={[styles.passwordRow, focused && styles.inputFocused]}>
        <TextInput
          placeholderTextColor="#A7ADA3"
          autoCapitalize="none"
          autoCorrect={false}
          {...props}
          secureTextEntry={!show}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={styles.passwordInput}
        />
        <TouchableOpacity onPress={() => setShow((s) => !s)} hitSlop={10}>
          <Text style={styles.toggle}>{show ? 'Hide' : 'Show'}</Text>
        </TouchableOpacity>
      </View>
      {!!hint && <Text style={styles.hint}>{hint}</Text>}
    </View>
  );
}

export function ErrorBox({ message }) {
  if (!message) return null;
  return (
    <View style={styles.error}>
      <Text style={styles.errorText}>{message}</Text>
    </View>
  );
}

export function PrimaryButton({ title, onPress, loading, disabled }) {
  return (
    <TouchableOpacity
      style={[styles.btn, (loading || disabled) && styles.btnDisabled]}
      onPress={onPress}
      disabled={loading || disabled}
      activeOpacity={0.85}
    >
      {loading ? (
        <ActivityIndicator color={COLORS.greenDark} />
      ) : (
        <Text style={styles.btnText}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

export function AuthSwitch({ text, link, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={styles.switchRow}>
      <Text style={styles.switchText}>
        {text} <Text style={styles.switchLink}>{link}</Text>
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: PAGE_BG },
  scroll: { flexGrow: 1 },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'android' ? 40 : 56,
    paddingBottom: 8,
    backgroundColor: PAGE_BG,
    zIndex: 10,
  },
  back: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: BORDER,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerSpace: { width: 40 },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  brand: {
    fontFamily: FONTS.title,
    fontSize: 18,
    includeFontPadding: false,
    color: COLORS.greenDark,
  },

  panel: {
    flexGrow: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 36,
    gap: 16,
  },

  title: {
    fontFamily: FONTS.title,
    fontSize: 34,
    lineHeight: 40,
    color: COLORS.greenDark,
  },
  subtitle: {
    fontFamily: FONTS.body,
    fontSize: 15,
    lineHeight: 22,
    color: COLORS.muted,
    marginTop: 4,
  },

  google: {
    height: 54,
    borderRadius: 27,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: BORDER,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginTop: 4,
  },
  googleText: { fontFamily: FONTS.black, fontSize: 15, color: '#1F2D1C' },

  divider: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  dividerLine: { flex: 1, height: 1, backgroundColor: BORDER },
  dividerText: { fontFamily: FONTS.body, fontSize: 13, color: COLORS.muted },

  field: { gap: 6 },
  label: { fontFamily: FONTS.black, fontSize: 14, color: '#1F2D1C' },
  input: {
    height: 54,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: BORDER,
    backgroundColor: FIELD_BG,
    paddingHorizontal: 16,
    fontFamily: FONTS.body,
    fontSize: 15,
    color: '#1F2D1C',
  },
  inputFocused: { borderColor: COLORS.greenDark, backgroundColor: '#FFFFFF' },
  hint: { fontFamily: FONTS.body, fontSize: 12, color: COLORS.muted },

  passwordRow: {
    height: 54,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: BORDER,
    backgroundColor: FIELD_BG,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  passwordInput: {
    flex: 1,
    height: '100%',
    fontFamily: FONTS.body,
    fontSize: 15,
    color: '#1F2D1C',
  },
  toggle: { fontFamily: FONTS.black, fontSize: 13, color: COLORS.greenDark },

  error: {
    backgroundColor: '#FFF4EF',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  errorText: { fontFamily: FONTS.body, fontSize: 14, color: DANGER },

  btn: {
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.yellow,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  btnDisabled: { opacity: 0.6 },
  btnText: { fontFamily: FONTS.black, fontSize: 16, color: COLORS.greenDark },

  switchRow: { alignItems: 'center', marginTop: 4 },
  switchText: { fontFamily: FONTS.body, fontSize: 14, color: COLORS.muted },
  switchLink: { fontFamily: FONTS.black, color: COLORS.greenDark },
});