import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { useFocusEffect, useNavigation } from '@react-navigation/native';
import api from '../../api/api';

export default function ListaCategorias() {
  const navigation = useNavigation();

  const [listaCategorias, setListaCategorias] = useState([]);

  useEffect(() => {
    buscarCategorias();
  }, []);

  useFocusEffect(
    useCallback(() => {
      buscarCategorias();
    }, [])
  );

  const buscarCategorias = async () => {
    try {
      const retorno = await api.get('/categorias/selecionar');

      setListaCategorias(retorno.data.result || []);
    } catch (erro) {
      console.error(erro);
      Alert.alert(
        'Falha',
        'Não foi possível carregar as categorias.'
      );
    }
  };

  const abrirEdicao = (categoria) => {
    if (!categoria) {
      Alert.alert(
        'Aviso',
        'Nenhuma categoria foi selecionada.'
      );
      return;
    }

    navigation.navigate(
      'CategoriaScreenEditar',
      categoria
    );
  };

  const removerCategoria = (codigo) => {
    Alert.alert(
      'Excluir categoria',
      'Confirma a remoção deste registro?',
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
              if (!codigo || codigo <= 0) {
                Alert.alert(
                  'Aviso',
                  'Código inválido.'
                );
                return;
              }

              await api.delete(
                `/categorias/deletar/${codigo}`
              );

              Alert.alert(
                'Sucesso',
                'Categoria removida.'
              );

              buscarCategorias();
            } catch (erro) {
              console.error(erro);

              if (
                erro?.message?.includes(
                  'FOREIGN KEY constraint failed'
                )
              ) {
                Alert.alert(
                  'Operação bloqueada',
                  'Existem produtos vinculados a esta categoria.'
                );
              } else {
                Alert.alert(
                  'Erro',
                  'A exclusão não pôde ser realizada.'
                );
              }
            }
          },
        },
      ]
    );
  };

  const renderizarCategoria = ({ item }) => (
    <View style={styles.cartao}>
      <View style={styles.faixaLateral} />

      <View style={styles.corpoCartao}>
        <View style={styles.informacoes}>
          <Text style={styles.textoPrincipal}>
            Código: {item.Id}
          </Text>

          <Text style={styles.textoPrincipal}>
            Nome: {item.Nome}
          </Text>
        </View>

        <View style={styles.botoesAcao}>
          <TouchableOpacity
            style={[
              styles.botaoAcao,
              styles.botaoEditar,
            ]}
            onPress={() => abrirEdicao(item)}
          >
            <Text style={styles.textoBotao}>
              Alterar
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.botaoAcao,
              styles.botaoExcluir,
            ]}
            onPress={() => removerCategoria(item.Id)}
          >
            <Text style={styles.textoBotao}>
              Remover
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.tela}>
      <StatusBar style="auto" />

      <View style={styles.topo}>
        <Text style={styles.titulo}>
          Categorias
        </Text>

        <TouchableOpacity
          style={styles.botaoNovo}
          onPress={() =>
            navigation.navigate(
              'CategoriaScreenIncluir'
            )
          }
        >
          <Text style={styles.textoNovo}>
            Novo
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={listaCategorias}
        keyExtractor={(item) => item.Id.toString()}
        renderItem={renderizarCategoria}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },

  topo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 20,
    marginBottom: 10,
  },

  titulo: {
    fontSize: 22,
    fontWeight: '700',
  },

  botaoNovo: {
    backgroundColor: '#2E8B57',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },

  textoNovo: {
    color: '#FFF',
    fontWeight: 'bold',
  },

  cartao: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    marginHorizontal: 12,
    marginTop: 12,
    borderRadius: 10,
    overflow: 'hidden',
    elevation: 3,
  },

  faixaLateral: {
    width: 8,
    backgroundColor: '#FF9800',
  },

  corpoCartao: {
    flex: 1,
    padding: 14,
  },

  informacoes: {
    marginBottom: 12,
  },

  textoPrincipal: {
    fontSize: 15,
    marginBottom: 4,
    fontWeight: '500',
  },

  botoesAcao: {
    flexDirection: 'row',
  },

  botaoAcao: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 6,
    alignItems: 'center',
  },

  botaoEditar: {
    backgroundColor: '#D6EAF8',
    marginRight: 6,
  },

  botaoExcluir: {
    backgroundColor: '#FADBD8',
  },

  textoBotao: {
    fontWeight: '600',
  },
});