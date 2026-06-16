import { StatusBar } from 'expo-status-bar';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import api from '../../api/api';

export default function AtualizarCategoria() {
  const navigation = useNavigation();
  const { params } = useRoute();

  const [categoria, setCategoria] = useState({
    codigo: '',
    titulo: '',
    detalhes: '',
  });

  useEffect(() => {
    if (params) {
      setCategoria({
        codigo: params.Id,
        titulo: params.Nome,
        detalhes: params.Descricao,
      });
    }
  }, [params]);

  const validarCampos = () => {
    if (categoria.titulo.trim().length < 3) {
      Alert.alert('Aviso', 'Nome da categoria inválido.');
      return false;
    }

    if (categoria.detalhes.trim().length < 3) {
      Alert.alert('Aviso', 'Descrição inválida.');
      return false;
    }

    if (!categoria.codigo) {
      Alert.alert('Aviso', 'Código da categoria não encontrado.');
      return false;
    }

    return true;
  };

  const atualizarRegistro = async () => {
    if (!validarCampos()) return;

    try {
      const payload = {
        id: categoria.codigo,
        nome: categoria.titulo,
        descricao: categoria.detalhes,
      };

      await api.put('/categorias/atualizar', payload);

      Alert.alert(
        'Atualização concluída',
        'Os dados da categoria foram alterados.'
      );

      navigation.goBack();
    } catch (err) {
      console.error('Falha ao atualizar categoria:', err);
      Alert.alert('Erro', 'Não foi possível concluir a atualização.');
    }
  };

  const alterarCampo = (campo, valor) => {
    setCategoria((anterior) => ({
      ...anterior,
      [campo]: valor,
    }));
  };

  return (
    <View style={estilos.areaPrincipal}>
      <StatusBar style="auto" />

      <Text style={estilos.cabecalho}>Alteração de Categoria</Text>

      <TextInput
        editable={false}
        value={String(categoria.codigo || '')}
        style={[estilos.campo, estilos.campoBloqueado]}
      />

      <TextInput
        placeholder="Nome da categoria"
        value={categoria.titulo}
        onChangeText={(texto) => alterarCampo('titulo', texto)}
        style={estilos.campo}
      />

      <TextInput
        multiline
        placeholder="Descrição da categoria"
        value={categoria.detalhes}
        onChangeText={(texto) => alterarCampo('detalhes', texto)}
        style={[estilos.campo, estilos.descricao]}
      />

      <View style={estilos.grupoBotoes}>
        <TouchableOpacity
          style={estilos.botaoVoltar}
          onPress={() => navigation.goBack()}
        >
          <Text>Voltar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={estilos.botaoAtualizar}
          onPress={atualizarRegistro}
        >
          <Text style={estilos.textoBotao}>Atualizar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  areaPrincipal: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },

  cabecalho: {
    marginTop: 30,
    marginBottom: 20,
    fontSize: 20,
    fontWeight: '600',
  },

  campo: {
    width: '92%',
    borderWidth: 1,
    borderColor: '#CFCFCF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 15,
  },

  campoBloqueado: {
    backgroundColor: '#F0F0F0',
  },

  descricao: {
    minHeight: 110,
    textAlignVertical: 'top',
  },

  grupoBotoes: {
    flexDirection: 'row',
    marginTop: 10,
  },

  botaoVoltar: {
    backgroundColor: '#E5E5E5',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 10,
    marginRight: 10,
  },

  botaoAtualizar: {
    backgroundColor: '#2E8B57',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 10,
  },

  textoBotao: {
    color: '#FFF',
    fontWeight: 'bold',
  },
});