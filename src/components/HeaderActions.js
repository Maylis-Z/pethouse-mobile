import { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, Pressable, Image, StyleSheet } from 'react-native';
import { COLORS, FONTS, SHADOW } from '../constants/colors';
import { imageUrl } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export function HeaderLogo() {
  return (
    <View style={styles.logoRow}>
      <Image source={{ uri: imageUrl('/images/logo.png') }} style={styles.logo} resizeMode="contain" />
      <Text style={styles.logoText}>The PetHouse</Text>
    </View>
  );
}

export function HeaderActions({ navigation }) {
  const { user, logout } = useAuth();
  const { count, clearCart } = useCart();
  const [open, setOpen] = useState(false);

  const initial = (user?.name || user?.email || 'U').trim().charAt(0).toUpperCase();

  const handleLogout = async () => {
    setOpen(false);
    clearCart();
    await logout();
  };

  return (
    <View style={styles.row}>
      <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.navigate('Cart')} activeOpacity={0.8}>
        <Text style={{ fontSize: 20 }}>🛒</Text>
        {count > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{count}</Text>
          </View>
        )}
      </TouchableOpacity>

      <TouchableOpacity style={styles.avatar} onPress={() => setOpen(true)} activeOpacity={0.8}>
        <Text style={styles.avatarText}>{initial}</Text>
      </TouchableOpacity>

      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)}>
          <Pressable style={styles.dropdown} onPress={() => {}}>
            <View style={styles.dropHead}>
              <View style={[styles.avatar, { width: 44, height: 44, borderRadius: 22 }]}>
                <Text style={[styles.avatarText, { fontSize: 20 }]}>{initial}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.dropName} numberOfLines={1}>{user?.name || 'User'}</Text>
                <Text style={styles.dropEmail} numberOfLines={1}>{user?.email}</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout} activeOpacity={0.7}>
              <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  logo: { width: 34, height: 34 },
  logoText: { fontFamily: FONTS.title, fontSize: 22, color: COLORS.greenDark },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  iconBtn: {
    width: 42, height: 42, borderRadius: 21, backgroundColor: COLORS.white,
    borderWidth: 1, borderColor: COLORS.border, justifyContent: 'center', alignItems: 'center',
  },
  badge: {
    position: 'absolute', top: -5, right: -5, minWidth: 22, height: 22, paddingHorizontal: 5,
    borderRadius: 11, backgroundColor: COLORS.lime, borderWidth: 2, borderColor: COLORS.heroCream,
    justifyContent: 'center', alignItems: 'center',
  },
  badgeText: { fontFamily: FONTS.black, fontSize: 11, color: COLORS.greenDark },
  avatar: {
    width: 38, height: 38, borderRadius: 19, backgroundColor: COLORS.lime,
    justifyContent: 'center', alignItems: 'center',
  },
  avatarText: { fontFamily: FONTS.title, fontSize: 17, color: COLORS.greenDark },
  backdrop: { flex: 1, backgroundColor: 'rgba(31,45,28,0.16)' },
  dropdown: {
    position: 'absolute', top: 70, right: 12, width: 270, backgroundColor: COLORS.white,
    borderRadius: 20, borderWidth: 1, borderColor: COLORS.border, padding: 10, ...SHADOW,
  },
  dropHead: {
    flexDirection: 'row', alignItems: 'center', gap: 12, padding: 8,
    borderBottomWidth: 1, borderBottomColor: COLORS.border, paddingBottom: 14,
  },
  dropName: { fontFamily: FONTS.bold, color: COLORS.greenDark, fontSize: 16 },
  dropEmail: { fontFamily: FONTS.body, color: COLORS.muted, fontSize: 12 },
  logoutBtn: { padding: 14, borderRadius: 12, marginTop: 6 },
  logoutText: { fontFamily: FONTS.bold, color: COLORS.danger, fontSize: 15 },
});