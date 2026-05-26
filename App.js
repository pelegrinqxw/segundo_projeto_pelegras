import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  StyleSheet,
  Alert // Adicionado para melhorar a experiência de tarefa vazia
} from 'react-native';

export default function App() {
  const [tarefa, setTarefa] = useState('');
  const [tarefas, setTarefas] = useState([]);
  // Estado para controlar o filtro selecionado: 'todas', 'concluidas' ou 'pendentes'
  const [filtro, setFiltro] = useState('todas'); 

  function adicionarTarefa() {
    // DESAFIO 1: Impedir tarefa vazia (com feedback visual)
    if (tarefa.trim() === '') {
      Alert.alert('Ops!', 'Você não pode adicionar uma tarefa vazia.');
      return;
    }

    const novaTarefa = {
      id: Date.now(),
      nome: tarefa,
      concluida: false
    };

    setTarefas([...tarefas, novaTarefa]);
    setTarefa('');
  }

  function concluirTarefa(id) {
    const listaAtualizada = tarefas.map(item => {
      if (item.id === id) {
        return {
          ...item,
          concluida: !item.concluida
        };
      }
      return item;
    });

    setTarefas(listaAtualizada);
  }

  function excluirTarefa(id) {
    const listaAtualizada = tarefas.filter(item => item.id !== id);
    setTarefas(listaAtualizada);
  }

  // DESAFIO 1: Mostrar total de concluídas
  const totalConcluidas = tarefas.filter(item => item.concluida).length;

  // DESAFIO 2: Lógica para filtrar as tarefas que aparecem na tela
  const tarefasFiltradas = tarefas.filter(item => {
    if (filtro === 'concluidas') return item.concluida;
    if (filtro === 'pendentes') return !item.concluida;
    return true; // 'todas'
  });

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Gerenciador de Tarefas</Text>

      <Text style={styles.label}>
        Digite uma tarefa que deseja adicionar à lista.
      </Text>
      
      <TextInput
        style={styles.input}
        placeholder='Digite uma tarefa'
        value={tarefa}
        onChangeText={setTarefa}
      />
       
      <Pressable style={styles.botao} onPress={adicionarTarefa}>
        <Text style={styles.textoBotao}>Adicionar</Text>
      </Pressable>

      {/* Contadores atualizados */}
      <View style={styles.containerContadores}>
        <Text style={styles.contador}>Total: {tarefas.length}</Text>
        <Text style={styles.contador}>Concluídas: {totalConcluidas}</Text>
      </View>

      {/* DESAFIO 2: Botões de Filtro */}
      <View style={styles.containerFiltros}>
        <Pressable 
          style={[styles.botaoFiltro, filtro === 'todas' && styles.botaoFiltroAtivo]} 
          onPress={() => setFiltro('todas')}
        >
          <Text style={[styles.textoFiltro, filtro === 'todas' && styles.textoFiltroAtivo]}>Todas</Text>
        </Pressable>

        <Pressable 
          style={[styles.botaoFiltro, filtro === 'concluidas' && styles.botaoFiltroAtivo]} 
          onPress={() => setFiltro('concluidas')}
        >
          <Text style={[styles.textoFiltro, filtro === 'concluidas' && styles.textoFiltroAtivo]}>Concluídas</Text>
        </Pressable>

        <Pressable 
          style={[styles.botaoFiltro, filtro === 'pendentes' && styles.botaoFiltroAtivo]} 
          onPress={() => setFiltro('pendentes')}
        >
          <Text style={[styles.textoFiltro, filtro === 'pendentes' && styles.textoFiltroAtivo]}>Pendentes</Text>
        </Pressable>
      </View>

      {/* A lista agora consome 'tarefasFiltradas' em vez da lista bruta */}
      <FlatList
        data={tarefasFiltradas}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Pressable onPress={() => concluirTarefa(item.id)} style={{ flex: 1 }}>
              <Text style={[styles.nome, item.concluida && styles.concluida]}>
                {item.nome}
              </Text>
            </Pressable>

            <Pressable onPress={() => excluirTarefa(item.id)}>
              <Text style={styles.excluir}>X</Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 50,
    backgroundColor: '#F5F5F5'
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center'
  },
  label: {
    fontSize: 16,
    marginBottom: 10,
    color: '#333'
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: '#fff'
  },
  botao: {
    backgroundColor: '#0dd57e',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20
  },
  textoBotao: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16
  },
  containerContadores: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15
  },
  contador: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#555'
  },
  containerFiltros: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20
  },
  botaoFiltro: {
    flex: 1,
    paddingVertical: 8,
    marginHorizontal: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#fff',
    alignItems: 'center'
  },
  botaoFiltroAtivo: {
    backgroundColor: '#0dd57e',
    borderColor: '#0dd57e'
  },
  textoFiltro: {
    fontSize: 13,
    color: '#666',
    fontWeight: '600'
  },
  textoFiltroAtivo: {
    color: '#fff'
  },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: '#fff'
  },
  nome: {
    fontSize: 18,
    color: '#333'
  },
  concluida: {
    textDecorationLine: 'line-through',
    color: '#999'
  },
  excluir: {
    color: 'red',
    fontWeight: 'bold',
    fontSize: 18,
    paddingHorizontal: 10
  }
});
