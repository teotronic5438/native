import React, { useState } from "react";
import { Text, View, StyleSheet, TextInput, TouchableOpacity, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface Tarea {
  id: string;
  texto: string;
  completada: boolean;
}

export default function Index() {
  // Estado de listado de tareas
  const [tareas, setTareas] = useState<Tarea[]>([]);

  // Estador de tarea nueva - La tarea posee id, texto y completada, pero en el estado
  // solo guardaremos el texto ya que el input solo sera texto
  const [nuevaTarea, setNuevaTarea] = useState("");

  // Función para agregar una nueva tarea
  const agregarTarea = () => {
    if (nuevaTarea.trim()) {
      const nuevaTareaObj: Tarea = {
        id: Date.now().toString(),
        texto: nuevaTarea.trim(),
        completada: false,
      };
      // spread operator para crear un nuevo array con la nueva tarea
      setTareas([...tareas, nuevaTareaObj]);

      // Limpiar el input
      setNuevaTarea("");
    }
  };

  // Cambia de completada de true a false o viceversa
  const toggleTarea = (id: string) => {
    setTareas(tareas.map((tarea: Tarea) => tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea));
  };

  // Elimina una tarea
  const eliminarTarea = (id: string) => {
    setTareas(tareas.filter((tarea: Tarea) => tarea.id !== id));
  };

  const renderItem = ({ item }: { item: Tarea }) => (
    // Renderizado de cada item de la lista
    <View key={item.id} style={styles.itemContainer}>

      {/* Este touchable es para marcar como completada la tarea */}
      <TouchableOpacity style={styles.item} onPress={() => toggleTarea(item.id)}>

        <View style={[styles.checkbox, item.completada && styles.checkboxCompletado]}>
          {item.completada && <Text style={styles.checkmark}>✓</Text>}
        </View>

        <Text style={[styles.textoTarea, item.completada && styles.textoTareaCompletado]}>{item.texto}</Text>

      </TouchableOpacity>


      {/* Este touchable es para eliminar la tarea */}
      <TouchableOpacity onPress={() => eliminarTarea(item.id)}>
        <Text style={styles.textoEliminar}>🗑️</Text>
      </TouchableOpacity>

    </View>
  );
  
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>Mi lista de tareas</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Escribe una tarea"
          value={nuevaTarea}
          onChangeText={setNuevaTarea}
        />
        <TouchableOpacity style={styles.boton} onPress={agregarTarea}>
          <Text style={styles.botonTexto}>Agregar</Text>
        </TouchableOpacity>
      </View>

      {/* Contadores de tareas */}
      <Text style={styles.contador}>Tareas Totales: {tareas.length}</Text>
      <Text style={styles.contador}>Tareas Pendientes: {tareas.filter((tarea: Tarea) => !tarea.completada).length}</Text>
      <Text style={styles.contador}>Tareas Completadas: {tareas.filter((tarea: Tarea) => tarea.completada).length}</Text>

      {/* Renderizado condicional: si hay tareas, mostrar la lista, si no, mostrar un mensaje */}
      <FlatList
        data={tareas}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
      />

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  contador: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 5,
  },
  boton: {
    backgroundColor: '#007AFF',
    padding: 15,
    marginLeft: 10,
    borderRadius: 5,
  },
  botonTexto: {
    color: 'white',
    fontWeight: 'bold',
  },
  itemContainer: {
    flexDirection: 'row',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  item: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 22,
    height: 22,
    borderWidth: 2,
    borderColor: '#007AFF',
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxCompletado: {
    backgroundColor: '#007AFF',
  },
  checkmark: {
    color: 'white',
    fontSize: 14,
  },
  textoTarea: {
    fontSize: 16,
  },
  textoTareaCompletado: {
    textDecorationLine: 'line-through',
    color: '#aaa',
  },
  textoEliminar: {
    fontSize: 20,
    marginLeft: 10,
  },
});