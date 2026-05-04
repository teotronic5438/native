import { StyleSheet, View, Text, ActivityIndicator, FlatList, TouchableOpacity, Platform} from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";  // siempre lo usamos para que no se toque con el nocth
import { useEffect, useState } from "react";
import { API_URL } from "@/constants/api";
import { FastPostButton } from "@/components/FastPostButton";

// Usaremos Ionicons por tener iconos de sol/luna muy limpios
import Icon from 'react-native-vector-icons/Ionicons';

// modificacion para theme
import {useTheme} from "@/context/ThemeContext";

interface User{
  id: number;
  name: string,
  username: string,
  email: string,
  phone: string,
  website: string
};

export default function Index() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true)

  // modificacion para theme
  const {colors, theme, toggleTheme} = useTheme();

  const isLight = theme === 'light';

  const fetchUsers = async () => {
    try{
      const response = await fetch(API_URL)
      // antes de convertir la respuesta debo ver si hay algun error
      if(!response.ok){
        throw new Error("Error al obtener los usuarios")
      }
      const data = await response.json()
      setUsers(data)
      setLoading(false)
    }catch(error){
      console.log("No se pudo conectar", error)
    }finally{
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  return (
    // <SafeAreaProvider style={styles.container}>
    <SafeAreaProvider style={{...styles.container, backgroundColor: colors.background}}>
      {/* <View style={styles.header}> */}
      <View style={{...styles.header, backgroundColor: colors.card, borderBottomColor: colors.border}}>
        {/* <Text style={styles.title}>Lista de Usuarios</Text> */}
        <Text style={{...styles.title, color: colors.text}}>Lista de Usuarios</Text>
        <FastPostButton onFinish={fetchUsers} />
        {/* <Button title={theme === 'light' ? 'Claro' : 'Oscuro'} onPress={toggleTheme} color={colors.primary} /> */}

        <TouchableOpacity
      onPress={toggleTheme}
      activeOpacity={0.8}
      style={[
        styles.toggleContainer,
        {
          backgroundColor: isLight ? '#F0F0F0' : '#333333', // Fondos fijos para el switch
          borderColor: colors.border,
        },
      ]}
    >
      {/* Parte del Sol (Claro) */}
      <View style={[styles.section, isLight && { backgroundColor: colors.primary, borderRadius: 20 }]}>
        <Icon 
            name={Platform.OS === 'ios' ? 'ios-sunny' : 'sunny'} 
            size={18} 
            color={isLight ? '#FFFFFF' : '#999999'} 
        />
        <Text style={[styles.text, { color: isLight ? '#FFFFFF' : '#999999' }]}>
          Claro
        </Text>
      </View>

      {/* Parte de la Luna (Oscuro) */}
      <View style={[styles.section, !isLight && { backgroundColor: colors.primary, borderRadius: 20 }]}>
        <Icon 
            name={Platform.OS === 'ios' ? 'ios-moon' : 'moon'} 
            size={18} 
            color={!isLight ? '#FFFFFF' : '#999999'} 
        />
        <Text style={[styles.text, { color: !isLight ? '#FFFFFF' : '#999999' }]}>
          Oscuro
        </Text>
      </View>
    </TouchableOpacity>

      </View>

      {
        loading && users.length === 0 ? (
          <View style={styles.loading}>
            {/* <ActivityIndicator size="large" color="#0000ff" /> */}
            <ActivityIndicator size="large" color={colors.primary} />
            <Text>Cargando usuarios...</Text>
          </View>
        ) : (
          <FlatList
            data={users}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              // <View style={styles.user}>
              <View style={{...styles.user, backgroundColor: colors.card, borderBottomColor: colors.border}}>
                {/* <Text style={styles.userName}>{item.name}</Text> */}
                <Text style={{...styles.userName, color: colors.text}}>{item.name}</Text>
                {/* <Text style={styles.userEmail}>{item.email}</Text> */}
                <Text style={{...styles.userEmail, color: colors.textSecondary}}>{item.email}</Text>
              </View>
            )}
            refreshing={loading}
            onRefresh={fetchUsers}
            ListEmptyComponent={
              <View style={styles.centered}>
                {/* <Text>No hay ususarios disponibles</Text> */}
                <Text style={{...styles.userEmail, color: colors.textSecondary}}>No hay ususarios disponibles</Text>
              </View>
            }
          />
        )
      }

    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    paddingTop: 20
  },
  header: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    alignItems: "center",
    backgroundColor: "#fff"
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333"
  },
  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 10
  },
  user: {
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 16,
    borderRadius: 10,
    elevation: 2, // Android
    shadowColor: "#000", // iOS
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 }
  },
  userName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#222"
  },
  userEmail: {
    fontSize: 14,
    color: "#666",
    marginTop: 4
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 40
  },
  // Dentro de StyleSheet.create
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 4,
    borderRadius: 25,
    borderWidth: 1,
    width: 150, 
    height: 40,
    justifyContent: 'space-between',
    marginTop: 10, // Para que no pegue con el botón de arriba
  },
  section: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    paddingHorizontal: 8,
    gap: 4,
  },
  text: {
    fontSize: 12,
    fontWeight: '600',
  },
});