import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../api/client';
import AuthLayout, {
  Field,
  PasswordField,
  ErrorBox,
  PrimaryButton,
  GoogleButton,
  OrDivider,
  AuthSwitch,
} from '../components/AuthLayout';

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    if (!email || !password) return setError('Please fill in all fields.');
    setError('');
    setLoading(true);
    try {
      await login(email.trim(), password);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to shop for your pets.">
      <GoogleButton title="Continue with Google" />
      <OrDivider />
      <Field
        label="Email"
        placeholder="you@example.com"
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="email-address"
        autoComplete="email"
        value={email}
        onChangeText={setEmail}
      />
      <PasswordField
        label="Password"
        placeholder="Your password"
        autoComplete="password"
        value={password}
        onChangeText={setPassword}
        onSubmitEditing={handleLogin}
        returnKeyType="go"
      />
      <ErrorBox message={error} />
      <PrimaryButton title="Sign in" onPress={handleLogin} loading={loading} />
      <AuthSwitch
        text="No account yet?"
        link="Sign up"
        onPress={() => navigation.navigate('Register')}
      />
    </AuthLayout>
  );
}