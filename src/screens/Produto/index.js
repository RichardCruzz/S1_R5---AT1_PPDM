import { StatusBar } from 'expo-status-bar';
import { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Alert,
  Pressable,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import api from '../../api/api';

export default function ProdutosView() {
  const [itens, setItens] = useState([]);

  const carregarProdutos = async () => {
    try {
      const resultado = await api.get('/produtos');
      setItens(resultado.data.result);
    } catch (erro) {
      console.log(erro);
      Alert.alert('Falha', 'Erro ao buscar os produtos.');
    }
  };

  useEffect(() => {
    carregarProdutos();
  }, []);

  useFocusEffect(
    useCallback(() => {
      carregarProdutos();
    }, [])
  );

  const confirmarExclusao = (produtoId) => {
    Alert.alert(
      'Excluir Registro',
      'Deseja remover este produto da lista?',
      [
        {
          text: 'Voltar',
          style: 'cancel',
        },
        {
          text: 'Remover',
          style: 'destructive',
          onPress: async () => {
            try {
              if (!produtoId) {
                Alert.alert('Aviso', 'Identificador inválido.');
                return;
              }

              await api.delete(`/produtos/${produtoId}`);

              Alert.alert('Concluído', 'Produto removido.');

              carregarProdutos();
            } catch (erro) {
              console.log(erro);
              Alert.alert('Erro', 'Não foi possível excluir o registro.');
            }
          },
        },
      ]
    );
  };

  const exibirItem = ({ item }) => (
    <View style={styles.box}>
      <Text style={styles.info}>Código: {item.Id}</Text>
      <Text style={styles.info}>Nome: {item.Nome}</Text>
      <Text style={styles.info}>Valor: R$ {item.Preco}</Text>

      <Pressable
        style={styles.removeButton}
        onPress={() => confirmarExclusao(item.Id)}
      >
        <Text style={styles.buttonText}>Remover</Text>
      </Pressable>
    </View>
  );

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />

      <Text style={styles.header}>Produtos Cadastrados</Text>

      <FlatList
        data={itens}
        renderItem={exibirItem}
        keyExtractor={(produto) => produto.Id.toString()}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  header: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginVertical: 20,
    color: '#0F172A',
  },

  listContainer: {
    paddingHorizontal: 12,
  },

  box: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
    elevation: 2,
  },

  info: {
    fontSize: 15,
    marginBottom: 4,
    color: '#334155',
  },

  removeButton: {
    marginTop: 12,
    alignItems: 'center',
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#DC2626',
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});