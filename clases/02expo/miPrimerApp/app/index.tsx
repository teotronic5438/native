import { Button, Text, View, ScrollView, } from "react-native";
import { Link } from "expo-router";
import Clase02 from "./Clase02";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView>
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
          }}
        >

          <Text>Edit app/index.tsx to edit this screen.</Text>

          <Clase02 />

          <Text>Edit app/index.tsx to edit this screen.</Text>

          <View style={{ height: 1, backgroundColor: "black", width: "100%" }} />

          <Link href="/Clase02" asChild>
            <Button title="Clase 02" />
          </Link>
        </View>
      </ScrollView>
    </SafeAreaView >
  );
}
