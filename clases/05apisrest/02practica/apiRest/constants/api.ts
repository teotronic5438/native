// No siempre se hace pero en este caso si para conectar con mi api
import { Platform } from "react-native";

const ip = Platform.OS === "android" ? "192.168.0.4" : "localhost";

// la url siempre la tenemos que usar
export const API_URL = `http://${ip}:3000/users`;