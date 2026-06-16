import { StatusBar } from 'expo-status-bar';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function TelaInicial() {
  const nav = useNavigation();

  const opcoes = [
    { titulo: 'Categorias', rota: 'CategoriaScreen' },
    { titulo: 'Produtos', rota: 'ProdutoScreen' },
  ];

  return (
    <View style={estilos.areaPrincipal}>
      <StatusBar style="dark" />

      <Text style={estilos.cabecalho}>Sistema de Cadastro</Text>

      {opcoes.map((item) => (
        <Pressable
          key={item.rota}
          style={estilos.botaoMenu}
          onPress={() => nav.navigate(item.rota)}
        >
          <Text style={estilos.textoBotao}>{item.titulo}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const estilos = StyleSheet.create({
  areaPrincipal: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    backgroundColor: '#F8FAFC',
  },

  cabecalho: {
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 40,
    color: '#0F172A',
  },

  botaoMenu: {
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    alignItems: 'center',
  },

  textoBotao: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '500',
  },
});