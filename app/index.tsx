import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { router } from 'expo-router';

export default function Login() {
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (password === '1234') {
      router.push('./admin');
    } else {
      Alert.alert('Acesso Negado', 'Senha incorreta.');
    }
  };

  return (
    <View style={{
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20,
      backgroundColor: '#F5F7FA'
    }}>
      
      <Text style={{
        fontSize: 32,
        fontWeight: 'bold',
        color: '#1E88E5',
        marginBottom: 25
      }}>
        TechMarket Kiosk
      </Text>

      <TouchableOpacity
        style={{
          backgroundColor: '#1E88E5',
          padding: 15,
          width: '80%',
          borderRadius: 10,
          marginBottom: 20,
          shadowColor: '#000',
          shadowOpacity: 0.2,
          shadowRadius: 5,
          elevation: 4
        }}
        onPress={() => router.push('./vitrine')}
      >
        <Text style={{ color: '#fff', textAlign: 'center', fontSize: 18, fontWeight: '600' }}>
          Entrar como Cliente
        </Text>
      </TouchableOpacity>

      <View style={{ width: '80%', marginBottom: 15 }}>
        <Text style={{ color: '#333', fontSize: 16, marginBottom: 5 }}>Senha do gerente:</Text>

        <TextInput
          placeholder="Digite a senha"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          style={{
            width: '100%',
            backgroundColor: '#fff',
            padding: 12,
            borderRadius: 8,
            fontSize: 16,
            borderWidth: 1,
            borderColor: '#ccc'
          }}
        />
      </View>

      <TouchableOpacity
        style={{
          backgroundColor: '#43A047',
          padding: 15,
          width: '80%',
          borderRadius: 10,
          shadowColor: '#000',
          shadowOpacity: 0.2,
          shadowRadius: 5,
          elevation: 4
        }}
        onPress={handleLogin}
      >
        <Text style={{ color: '#fff', textAlign: 'center', fontSize: 18, fontWeight: '600' }}>
          Área Administrativa
        </Text>
      </TouchableOpacity>
    </View>
  );
}
