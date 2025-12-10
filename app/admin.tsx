import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, FlatList, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { supabase } from './lib/supabase';

type Product = {
  id: number;
  title: string;
  price: number;
  image?: string;
  description?: string;
};

export default function Admin() {
  const [produtos, setProdutos] = useState<Product[]>([]);
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState('');
  const [description, setDescription] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);

  // ============================
  // 📌 CARREGAR DADOS
  // ============================
  const carregar = async () => {
    const { data, error } = await supabase
      .from('products') // <-- TABELA CORRETA
      .select('*');

    if (error) {
      console.log(error);
      Alert.alert("Erro ao carregar produtos", error.message);
      return;
    }

    if (data) setProdutos(data);
  };

  useEffect(() => {
    carregar();
  }, []);

  // ============================
  // 📌 ADICIONAR OU ATUALIZAR
  // ============================
  const salvar = async () => {
    if (!title || !price) {
      return Alert.alert('Atenção', 'Preencha título e preço.');
    }

    if (editingId) {
      // ATUALIZAR
      const { error } = await supabase
        .from('products')
        .update({
          title,
          price: Number(price),
          description,
          image
        })
        .eq('id', editingId);

      if (error) return Alert.alert("Erro ao atualizar", error.message);

      Alert.alert("Sucesso!", "Produto atualizado com sucesso.");
      setEditingId(null);

    } else {
      // ADICIONAR
      const { error } = await supabase
        .from('products')
        .insert([{ title, price: Number(price), description, image }]);

      if (error) return Alert.alert("Erro ao adicionar", error.message);

      Alert.alert("Produto criado com sucesso!");
    }

    setTitle('');
    setPrice('');
    setDescription('');
    setImage('');
    carregar();
  };

  // ============================
  // 📌 DELETAR
  // ============================
  const deletar = async (id: number) => {
    const { error } = await supabase.from('products').delete().eq('id', id);

    if (error) return Alert.alert("Erro ao excluir", error.message);

    Alert.alert("Produto removido!");
    carregar();
  };

  // ============================
  // 📌 EDITAR
  // ============================
  const editar = (item: Product) => {
    setEditingId(item.id);
    setTitle(item.title);
    setPrice(String(item.price));
    setDescription(item.description ?? '');
    setImage(item.image ?? '');
  };

  return (
    <View style={{ flex: 1, padding: 20, marginTop: 30 }}>

      <TouchableOpacity onPress={() => router.push('/')} style={{ marginBottom: 20 }}>
        <Text style={{ fontSize: 20, color: 'blue' }}>⬅ Voltar</Text>
      </TouchableOpacity>

      <Text style={{ fontSize: 26, fontWeight: 'bold', marginBottom: 10 }}>Administração</Text>

      <TextInput placeholder="Título" value={title} onChangeText={setTitle} style={input} />
      <TextInput placeholder="Preço" value={price} onChangeText={setPrice} keyboardType="numeric" style={input} />
      <TextInput placeholder="Descrição" value={description} onChangeText={setDescription} style={input} />
      <TextInput placeholder="URL da imagem" value={image} onChangeText={setImage} style={input} />

      <TouchableOpacity style={btnSalvar} onPress={salvar}>
        <Text style={{ color: '#fff', textAlign: 'center', fontSize: 18 }}>
          {editingId ? 'Salvar Alterações' : 'Cadastrar Produto'}
        </Text>
      </TouchableOpacity>

      <FlatList
        data={produtos}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={card}>
            <Text style={{ fontSize: 20, fontWeight: 'bold' }}>{item.title}</Text>
            <Text style={{ fontSize: 18 }}>R$ {Number(item.price).toFixed(2)}</Text>

            <View style={{ flexDirection: 'row', marginTop: 10, gap: 10 }}>
              <TouchableOpacity style={btnEditar} onPress={() => editar(item)}>
                <Text style={{ color: '#fff' }}>Editar</Text>
              </TouchableOpacity>

              <TouchableOpacity style={btnExcluir} onPress={() => deletar(item.id)}>
                <Text style={{ color: '#fff' }}>Excluir</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

// ======================== Estilos =======================
const input = { backgroundColor: '#eee', padding: 12, borderRadius: 5, marginBottom: 10 };
const btnSalvar = { backgroundColor: 'green', padding: 15, borderRadius: 5, marginBottom: 20 };
const btnEditar = { backgroundColor: 'orange', padding: 10, borderRadius: 5 };
const btnExcluir = { backgroundColor: 'red', padding: 10, borderRadius: 5 };
const card = { backgroundColor: '#fff', padding: 15, borderRadius: 8, marginBottom: 15, elevation: 3 };
