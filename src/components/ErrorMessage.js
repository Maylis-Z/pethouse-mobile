import { View, Text, TouchableOpacity } from 'react-native';

export default function ErrorMessage({ message, onRetry }) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 }}>
      <Text style={{ fontSize: 40 }}>😿</Text>
      <Text style={{ marginTop: 8, textAlign: 'center' }}>{message}</Text>
      {onRetry && (
        <TouchableOpacity onPress={onRetry} style={{ marginTop: 16 }}>
          <Text style={{ fontWeight: 'bold' }}>Try again</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}