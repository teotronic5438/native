import { StyleSheet, View, Text, ActivityIndicator, FlatList } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";  // siempre lo usamos para que no se toque con el nocth
import { useEffect, useState } from "react";
import { API_URL } from "@/constants/api";
import { FastPostButton } from "@/components/FastPostButton";
  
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
    <SafeAreaProvider style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Lista de Usuarios</Text>
        <FastPostButton onFinish={fetchUsers} />
      </View>

      {
        loading && users.length === 0 ? (
          <View style={styles.loading}>
            <ActivityIndicator size="large" color="#0000ff" />
            <Text>Cargando usuarios...</Text>
          </View>
        ) : (
          <FlatList
            data={users}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <View style={styles.user}>
                <Text style={styles.userName}>{item.name}</Text>
                <Text style={styles.userEmail}>{item.email}</Text>
              </View>
            )}
            refreshing={loading}
            onRefresh={fetchUsers}
            ListEmptyComponent={
              <View style={styles.centered}>
                <Text>No hay ususarios disponibles</Text>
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
  }
});