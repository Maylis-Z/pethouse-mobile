import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { COLORS, FONTS } from '../constants/colors';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/Loader';
import { HeaderLogo, HeaderActions } from '../components/HeaderActions';
import LandingScreen from '../screens/LandingScreen.js';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import ProductsScreen from '../screens/ProductsScreen';
import ProductsDetailsScreen from '../screens/ProductsDetailsScreen';
import CartScreen from '../screens/CartScreen';
import CheckoutScreen from '../screens/CheckoutScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const { token, loading } = useAuth();

  if (loading) return <Loader />;

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: COLORS.heroCream },
        headerShadowVisible: false,
        headerTintColor: COLORS.greenDark,
        headerTitleStyle: { fontFamily: FONTS.title, color: COLORS.greenDark, fontSize: 22 },
        contentStyle: { backgroundColor: COLORS.bg },
      }}
    >
      {token ? (
        <>
          <Stack.Screen
            name="Products"
            component={ProductsScreen}
            options={({ navigation }) => ({
              title: '',
              headerBackVisible: false,
              headerLeft: () => <HeaderLogo />,
              headerRight: () => <HeaderActions navigation={navigation} />,
            })}
          />
        
          <Stack.Screen
            name="ProductDetails"
            component={ProductsDetailsScreen}
            options={{ title: 'Product details' }}
          />
          <Stack.Screen name="Cart" component={CartScreen} options={{ title: 'My cart' }} />
          <Stack.Screen name="Checkout" component={CheckoutScreen} options={{ title: 'Checkout' }} />
        </>
      ) : (
        <>
          <Stack.Screen name="Landing" component={LandingScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Register" component={RegisterScreen} options={{ headerShown: false }} />
        </>
      )}
    </Stack.Navigator>
  );
}