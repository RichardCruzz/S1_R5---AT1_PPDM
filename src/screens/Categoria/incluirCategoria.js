import { StatusBar } from 'expo-status-bar';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import api from '../../api/api';

export default function NovaCategoria() {
  const navigation = useNavigation();

  const [dadosCategoria, setDadosCategoria] = useState({
    nome: '',
    descricao: '',
  });

  const atualizarCampo = (campo, valor) => {
    setDadosCategoria((dadosAnteriores) => ({
      ...dadosAnteriores,
      [campo]: valor,
    }));
  };

  const validarFormulario = () => {
    if (dadosCategoria.nome.trim().length < 3) {
      Alert.alert('Validação', 'Digite um nome válido para a categoria.');
      return false;
    }

    if (dadosCategoria.descricao.trim().length < 3) {
      Alert.alert('Validação', 'Digite uma descrição válida.');
      return false;
    }

    return true;
  };

  const cadastrarCategoria = async () => {
    if (!validarFormulario()) return;

    try {
      const novaCategoria = {
        nome: dadosCategoria.nome,
        descricao: dadosCategoria.descricao,
      };

      await api.post('/categorias/criar', novaCategoria);

      Alert.alert(
        'Cadastro realizado',
        'Categoria cadastrada com sucesso.'
      );

      navigation.goBack();
    } catch (erro) {
      console.error('Erro ao cadastrar categoria:', erro);

      Alert.alert(
        'Falha',
        'Não foi possível concluir o cadastro da categoria.'
      );
    }
  };

  return (
    <View style={styles.pagina}>
      <StatusBar style="auto" />

      <Text style={styles.tituloTela}>
        Cadastro de Categoria
      </Text>

      <TextInput
        placeholder="Informe o nome"
        value={dadosCategoria.nome}
        onChangeText={(texto) => atualizarCampo('nome', texto)}
        style={styles.campoTexto}
      />

      <TextInput
        multiline
        placeholder="Informe a descrição"
        value={dadosCategoria.descricao}
        onChangeText={(texto) => atualizarCampo('descricao', texto)}
        style={[styles.campoTexto, styles.campoDescricao]}
      />

      <View style={styles.areaBotoes}>
        <TouchableOpacity
          style={styles.botaoCancelar}
          onPress={() => navigation.goBack()}
        >
          <Text>Voltar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botaoConfirmar}
          onPress={cadastrarCategoria}
        >
          <Text style={styles.textoBranco}>
            Cadastrar
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  pagina: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },

  tituloTela: {
    marginTop: 30,
    marginBottom: 25,
    fontSize: 20,
    fontWeight: '600',
  },

  campoTexto: {
    width: '92%',
    borderWidth: 1,
    borderColor: '#C8C8C8',
    borderRadius: 12,
    padding: 12,
    marginBottom: 15,
  },

  campoDescricao: {
    minHeight: 110,
    textAlignVertical: 'top',
  },

  areaBotoes: {
    flexDirection: 'row',
    marginTop: 10,
  },

  botaoCancelar: {
    backgroundColor: '#E6E6E6',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 10,
    marginRight: 10,
  },

  botaoConfirmar: {
    backgroundColor: '#2E8B57',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 10,
  },

  textoBranco: {
    color: '#FFF',
    fontWeight: 'bold',
  },
});