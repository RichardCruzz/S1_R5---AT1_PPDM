import { StatusBar } from 'expo-status-bar';
import { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  FlatList,
  Alert
} from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';
import api from '../../api/api';

export default function ListaProdutos() {
  const navigator = useNavigation();
  const [listaProdutos, setListaProdutos] = useState([]);

  const buscarProdutos = async () => {
    try {
      const { data } = await api.get('/produtos');
      setListaProdutos(data.result);
    } catch (erro) {
      console.log(erro);
      Alert.alert('Aviso', 'Falha ao obter os produtos.');
    }
  };

  useEffect(() => {
    buscarProdutos();
  }, []);

  useFocusEffect(
    useCallback(() => {
      buscarProdutos();
    }, [])
  );

  const removerProduto = (codigo) => {
    Alert.alert(
      'Remover Produto',
      'Tem certeza que deseja remover este item?',
      [
        {
          text: 'Não',
          style: 'cancel',
        },
        {
          text: 'Sim',
          style: 'destructive',
          onPress: async () => {
            try {
              if (!codigo) {
                Alert.alert('Erro', 'Código inválido.');
                return;
              }

              await api.delete(`/produtos/deletar/${codigo}`);

              Alert.alert('Concluído', 'Produto removido com sucesso.');

              buscarProdutos();
            } catch (erro) {
              console.log(erro);
              Alert.alert('Erro', 'Não foi possível remover o produto.');
            }
          },
        },
      ]
    );
  };

  const renderizarProduto = ({ item }) => (
    <View style={estilos.caixaProduto}>
      <Text style={estilos.info}>Código: {item.Id}</Text>
      <Text style={estilos.info}>Produto: {item.Nome}</Text>
      <Text style={estilos.info}>
        Valor: R$ {parseFloat(item.Valor).toFixed(2)}
      </Text>
      <Text style={estilos.info}>
        Categoria: {item.CategoriaId}
      </Text>

      <Pressable
        style={estilos.botaoExcluir}
        onPress={() => removerProduto(item.Id)}
      >
        <Text style={estilos.textoBotao}>Remover</Text>
      </Pressable>
    </View>
  );

  return (
    <View style={estilos.tela}>
      <StatusBar style="dark" />

      <View style={estilos.topo}>
        <Text style={estilos.titulo}>Gerenciamento de Produtos</Text>

        <Pressable
          style={estilos.botaoNovo}
          onPress={() => navigator.navigate('ProdutoScreenIncluir')}
        >
          <Text style={estilos.textoNovo}>Novo</Text>
        </Pressable>
      </View>

      <FlatList
        data={listaProdutos}
        renderItem={renderizarProduto}
        keyExtractor={(produto) => produto.Id.toString()}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    paddingTop: 10,
  },

  topo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingBottom: 10,
  },

  titulo: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0F172A',
  },

  botaoNovo: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 10,
  },

  textoNovo: {
    color: '#FFF',
    fontWeight: '600',
  },

  caixaProduto: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 15,
    marginVertical: 8,
    padding: 15,
    borderRadius: 12,
    elevation: 2,
  },

  info: {
    fontSize: 15,
    color: '#334155',
    marginBottom: 4,
  },

  botaoExcluir: {
    marginTop: 10,
    alignSelf: 'flex-start',
    backgroundColor: '#DC2626',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },

  textoBotao: {
    color: '#FFF',
    fontWeight: '600',
  },
});