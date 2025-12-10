import React, { useCallback, useState } from 'react';
import { ActivityIndicator, Button, FlatList, Image, StyleSheet, Text, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { supabase } from './lib/supabase';

export default function ProductListScreen() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const { data, error: dbError } = await supabase
        .from('products')
        .select('*')
        .order('id', { ascending: true });

      if (dbError) throw dbError;

      setProducts(data || []);
      setError(null);
    } catch (err: any) {
      setError('Ocorreu um erro ao buscar os produtos.');
      console.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchProducts();
    }, [])
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  function handleConf() {
    router.navigate('/');
  }

  return (
    <View style={styles.container}>
      <View style={{ margin: 20, flexDirection: 'row', justifyContent: 'space-around' }}>
        <Button
          title='Voltar'
          color={'#1771e7ff'}
          onPress={handleConf}
        />
      </View>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.productContainer}>
            <Image source={{ uri: item.image }} style={styles.productImage} />
            <View style={styles.infoContainer}>
              <Text style={styles.productTitle} numberOfLines={2}>
                ({item.id}) {item.title}
              </Text>

              <Text style={styles.productPrice}>
                R$ {(Number(item.price) || 0).toFixed(2)}
              </Text>

            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f8f8' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  errorText: { color: 'red', fontSize: 16 },

  productContainer: {
    flexDirection: 'row',
    padding: 10,
    marginVertical: 8,
    marginHorizontal: 16,
    backgroundColor: '#ffffff',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3
  },

  productImage: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
    marginRight: 10
  },

  infoContainer: { flex: 1, justifyContent: 'center' },
  productTitle: { fontSize: 16, fontWeight: 'bold' },
  productPrice: { fontSize: 18, color: '#2e8b57', marginTop: 8 }
});
