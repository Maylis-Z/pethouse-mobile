import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import Svg, { Ellipse, Path, Rect, G } from 'react-native-svg';
import { COLORS, FONTS } from '../constants/colors';
import { Asset } from 'expo-asset';

// height = fraction of the screen height
// zoom: 1 = whole photo, 1.5 = tighter crop
// fx / fy: point of the photo (0 to 1) placed in the center of the circle
//   fy smaller = shows the upper part (face comes down into view)
//   fy bigger  = shows the lower part
//   fx smaller = shows the left side, fx bigger = shows the right side

const PETS = [
  {
    name: 'Coco',
    color: '#D9C8EE', // purple
    height: 0.26,
    image: require('../../assets/coco.png'),
    zoom: 1.2,
    fx: 0.5,
    fy: 0.3,
  },
  {
    name: 'Rocky',
    color: '#BFE3A8', // green
    height: 0.38,
    image: require('../../assets/rocky.png'),
    zoom: 1.1,
    fx: 0.5,
    fy: 0.4,
  },
  {
    name: 'Milo',
    color: '#F6C3D0', // pink
    height: 0.22,
    image: require('../../assets/milo.png'),
    zoom: 1.2,
    fx: 0.5,
    fy: 0.35,
  },
  {
    name: 'Luna',
    color: '#BDE0F2', // blue
    height: 0.31,
    image: require('../../assets/luna.png'),
    zoom: 1.1,
    fx: 0.5,
    fy: 0.5,
  },
];

// top / left are fractions of the screen height / width
const PAWS = [
  { top: 0.48, left: 0.05, size: 34, rotate: -20 },
  { top: 0.52, left: 0.83, size: 40, rotate: 25 },
  { top: 0.62, left: 0.02, size: 28, rotate: 15 },
  { top: 0.67, left: 0.88, size: 30, rotate: -15 },
  { top: 0.76, left: 0.1, size: 38, rotate: 30 },
  { top: 0.8, left: 0.8, size: 36, rotate: -30 },
  { top: 0.9, left: 0.04, size: 30, rotate: -10 },
  { top: 0.92, left: 0.86, size: 32, rotate: 20 },
  { top: 0.44, left: 0.36, size: 22, rotate: 12 },
  { top: 0.45, left: 0.62, size: 24, rotate: -18 },
];

function PawShape({ color }) {
  return (
    <>
      <Ellipse cx="50" cy="66" rx="24" ry="20" fill={color} />
      <Ellipse cx="22" cy="40" rx="9" ry="12" fill={color} />
      <Ellipse cx="40" cy="22" rx="9" ry="12" fill={color} />
      <Ellipse cx="60" cy="22" rx="9" ry="12" fill={color} />
      <Ellipse cx="78" cy="40" rx="9" ry="12" fill={color} />
    </>
  );
}

function Paw({ size = 40, color = COLORS.greenDark }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <PawShape color={color} />
    </Svg>
  );
}

function Logo({ size = 26 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <Path d="M14 58 L60 16 L106 58 Z" fill={COLORS.yellow} />
      <Rect x="24" y="54" width="72" height="52" rx="12" fill={COLORS.yellow} />
      <G transform="translate(38 58) scale(0.44)">
        <PawShape color={COLORS.greenDark} />
      </G>
    </Svg>
  );
}

function PetAvatar({ pet, size }) {
  const border = 2.5;
  const frame = size - border * 2;

  // real size of the photo, works on native and web
  let ratio = 1;
  try {
    const asset = Asset.fromModule(pet.image);
    if (asset.width && asset.height) ratio = asset.width / asset.height;
  } catch (e) {}

  const zoom = pet.zoom || 1;
  const w = (ratio >= 1 ? frame * ratio : frame) * zoom;
  const h = (ratio >= 1 ? frame : frame / ratio) * zoom;

  const fx = pet.fx ?? 0.5;
  const fy = pet.fy ?? 0.5;

  // clamp so the photo always fills the circle (no white edges)
  const left = Math.min(0, Math.max(frame - w, frame / 2 - fx * w));
  const top = Math.min(0, Math.max(frame - h, frame / 2 - fy * h));

  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        borderWidth: border,
        borderColor: COLORS.greenDark,
        backgroundColor: '#FFFFFF',
        overflow: 'hidden',
      }}
    >
      <Image
        source={pet.image}
        resizeMode="cover"
        style={{ position: 'absolute', width: w, height: h, left, top }}
      />
    </View>
  );
}

export default function LandingScreen({ navigation }) {
  const { width, height } = useWindowDimensions();
  const colW = width / PETS.length;
  const petSize = colW - 14;

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      {/* Logo pill */}
      <View style={styles.brandPill} pointerEvents="none">
        <Logo size={32} />
        <Text style={styles.brand}>Pet House</Text>
      </View>

      {/* Background paws */}
      {PAWS.map((p, i) => (
        <View
          key={i}
          pointerEvents="none"
          style={{
            position: 'absolute',
            top: height * p.top,
            left: width * p.left,
            opacity: 0.12,
            transform: [{ rotate: `${p.rotate}deg` }],
          }}
        >
          <Paw size={p.size} />
        </View>
      ))}

      {/* Hero: colored pills with pets */}
      <View style={[styles.hero, { height: height * 0.46 }]}>
        {PETS.map((pet) => (
          <View key={pet.name} style={{ width: colW, alignItems: 'center' }}>
            <View
              style={{
                width: colW,
                height: height * pet.height,
                backgroundColor: pet.color,
                borderBottomLeftRadius: colW / 2,
                borderBottomRightRadius: colW / 2,
                justifyContent: 'flex-end',
                alignItems: 'center',
                paddingBottom: 7,
              }}
            >
              <PetAvatar pet={pet} size={petSize} />
            </View>

            <Text style={styles.petName}>{pet.name}</Text>
          </View>
        ))}
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title}>
          Everything your pet{'\n'}needs,{' '}
          <Text style={styles.titleAccent}>delivered</Text>
        </Text>

        <Text style={styles.subtitle}>
          Food, toys and gear for dogs, cats{'\n'}and birds, all in one place.
        </Text>

        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.button}
          onPress={() => navigation.replace('Login')}
        >
          <Text style={styles.buttonText}>Get started</Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => navigation.replace('Login')}
          style={styles.loginRow}
        >
          <Text style={styles.loginText}>
            Already have an account?{' '}
            <Text style={styles.loginLink}>Log in</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFBEE',
  },

brandPill: {
  position: 'absolute',
  top: 48,
  left: 16,
  zIndex: 10,
  flexDirection: 'row',
  alignItems: 'center',
  gap: 6,
},

  brand: {
    fontFamily: FONTS.title,
    fontSize: 16,
    lineHeight: 18,
    includeFontPadding: false,  
    textAlignVertical: 'center',
    color: COLORS.greenDark,
  },

  hero: {
    flexDirection: 'row',
  },

  petName: {
    fontFamily: FONTS.black,
    fontSize: 13,
    color: '#1A1A1A',
    marginTop: 10,
  },

  content: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: 28,
    paddingBottom: 50,
  },

  title: {
    fontFamily: FONTS.title,
    fontSize: 36,
    lineHeight: 42,
    textAlign: 'center',
    color: '#276221',
  },

  titleAccent: {
    color: COLORS.greenDark,
  },

  subtitle: {
    fontFamily: FONTS.body,
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
    color: COLORS.muted,
    marginTop: 12,
  },

  button: {
    alignSelf: 'stretch',
    height: 56,
    borderRadius: 28,
    marginTop: 100,
    backgroundColor: COLORS.yellow,
    alignItems: 'center',
    justifyContent: 'center',
  },

  buttonText: {
    fontFamily: FONTS.black,
    fontSize: 17,
    color: COLORS.greenDark,
  },

  loginRow: {
    marginTop: 18,
  },

  loginText: {
    fontFamily: FONTS.body,
    fontSize: 14,
    color: COLORS.muted,
  },

  loginLink: {
    fontFamily: FONTS.black,
    color: COLORS.greenDark,
  },
});