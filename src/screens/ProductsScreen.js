import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  View, Text, TextInput, FlatList, ScrollView, TouchableOpacity,
  RefreshControl, StyleSheet, useWindowDimensions, Image,
} from 'react-native';
import { COLORS, FONTS, SHADOW } from '../constants/colors';
import { fetchProducts } from '../api/products';
import { getErrorMessage } from '../api/client';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage.js';

const icons = { all: '🐾', dog: '🐶', cat: '🐱', bird: '🐦', rabbit: '🐰', fish: '🐟' };

function Filter({ options, value, onChange, round }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ gap: round ? 16 : 22 }}
      keyboardShouldPersistTaps="handled"
    >
      {options.map((opt) => {
        const active = value === opt;
        const label = opt === 'all' ? 'All' : opt;
        return (
          <TouchableOpacity
            key={opt}
            onPress={() => onChange(opt)}
            style={round ? styles.category : [styles.tab, active && styles.tabActive]}
          >
            {round && (
              <View style={[styles.circle, active && styles.circleActive]}>
                <Text style={{ fontSize: 24 }}>{icons[opt] || '🐾'}</Text>
              </View>
            )}
            <Text style={[styles.label, active && styles.labelActive]}>{label}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

export default function ProductsScreen({ navigation }) {
  const { width } = useWindowDimensions();
  const cardWidth = (width - 44) / 2; // 16 + 12 + 16 spacing

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [animal, setAnimal] = useState('all');
  const [type, setType] = useState('all');

  const load = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    setError('');
    try {
      const { data } = await fetchProducts();
      setProducts(Array.isArray(data) ? data : data.products ?? []);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const animals = useMemo(
    () => ['all', ...new Set(products.map((p) => p.animal).filter(Boolean))],
    [products]
  );
  const types = useMemo(
    () => ['all', ...new Set(products.map((p) => p.type).filter(Boolean))],
    [products]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) =>
      (!q || p.name?.toLowerCase().includes(q) || p.description?.toLowerCase().includes(q)) &&
      (animal === 'all' || p.animal === animal) &&
      (type === 'all' || p.type === type)
    );
  }, [products, search, animal, type]);

  const clearFilters = () => { setSearch(''); setAnimal('all'); setType('all'); };

  if (loading) return <Loader />;
  if (error && products.length === 0) return <ErrorMessage message={error} onRetry={() => load()} />;

  const header = (
    <View style={{ gap: 16 }}>
      <View style={styles.banner}>
        <Image source={require('../../assets/hero.png')} style={styles.bannerImage} resizeMode="contain" />
      </View>

      <View style={styles.search}>
        <Text>🔍</Text>
        <TextInput
          style={styles.input}
          placeholder="What does your pet need?"
          placeholderTextColor="#9aa496"
          value={search}
          onChangeText={setSearch}
          returnKeyType="search"
        />
        {search !== '' && (
          <TouchableOpacity onPress={() => setSearch('')} hitSlop={12}>
            <Text style={styles.clearX}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      <Filter options={animals} value={animal} onChange={setAnimal} round />
      <Filter options={types} value={type} onChange={setType} />
    </View>
  );

  return (
    <View style={styles.screen}>
      <FlatList
        data={filtered}
        ListHeaderComponent={header}
        numColumns={2}
        keyExtractor={(item) => String(item.id ?? item._id)}
        columnWrapperStyle={{ gap: 12 }}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            width={cardWidth}
            onPress={() => navigation.navigate('ProductDetails', { productId: item.id ?? item._id })}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No products match your search.</Text>
            <TouchableOpacity style={styles.clearBtn} onPress={clearFilters}>
              <Text style={styles.clearText}>Clear filters</Text>
            </TouchableOpacity>
          </View>
        }
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => load(true)}
            tintColor={COLORS.greenDark}
            colors={[COLORS.greenDark]}
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.bg },
  banner: { backgroundColor: COLORS.heroCream, borderRadius: 20, overflow: 'hidden' },
  bannerImage: { width: '100%', height: 160 },
  search: {
    flexDirection: 'row', alignItems: 'center', gap: 10, height: 54, paddingHorizontal: 20,
    borderRadius: 999, backgroundColor: COLORS.white, ...SHADOW,
  },
  input: { flex: 1, fontFamily: FONTS.body, fontSize: 15, color: COLORS.text },
  clearX: { color: COLORS.muted },
  category: { alignItems: 'center', gap: 6 },
  circle: {
    width: 58, height: 58, borderRadius: 29, backgroundColor: COLORS.white,
    justifyContent: 'center', alignItems: 'center',
  },
  circleActive: { backgroundColor: COLORS.yellow },
  tab: { paddingVertical: 6, borderBottomWidth: 3, borderBottomColor: 'transparent' },
  tabActive: { borderBottomColor: COLORS.greenDark },
  label: { fontFamily: FONTS.semi, fontSize: 13, color: COLORS.muted, textTransform: 'capitalize' },
  labelActive: { fontFamily: FONTS.black, color: COLORS.greenDark },
  clearBtn: { backgroundColor: COLORS.yellow, borderRadius: 999, paddingHorizontal: 20, paddingVertical: 10 },
  clearText: { fontFamily: FONTS.black, fontSize: 13, color: COLORS.greenDark },
  list: { padding: 16, paddingBottom: 40, gap: 12 },
  empty: { alignItems: 'center', gap: 14, marginTop: 40 },
  emptyText: { fontFamily: FONTS.body, color: COLORS.muted },
});