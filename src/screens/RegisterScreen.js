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

export default function RegisterScreen({ navigation }) {
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = async () => {
    if (!name || !email || !password) return setError('Please fill in all fields.');
    if (password.length < 6) return setError('Password must contain at least 6 characters.');
    setError('');
    setLoading(true);
    try {
      await register(name.trim(), email.trim(), password);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Create account" subtitle="Join Pet House in a few seconds.">
      <GoogleButton title="Sign up with Google" />
      <OrDivider text="or sign up with email" />
      <Field
        label="Name"
        placeholder="Your name"
        autoCapitalize="words"
        autoComplete="name"
        value={name}
        onChangeText={setName}
      />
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
        placeholder="At least 6 characters"
        hint="Use at least 6 characters."
        value={password}
        onChangeText={setPassword}
        onSubmitEditing={handleRegister}
        returnKeyType="go"
      />
      <ErrorBox message={error} />
      <PrimaryButton title="Create account" onPress={handleRegister} loading={loading} />
      <AuthSwitch
        text="Already have an account?"
        link="Sign in"
        onPress={() => navigation.navigate('Login')}
      />
    </AuthLayout>
  );
}