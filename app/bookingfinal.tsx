import Flights from "@/components/flights";
import { router, useLocalSearchParams } from "expo-router";
import { View, Text, Button, Alert, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { auth, database } from "../src/config/firebase"; 
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { style } from "@/styles/style";

export default function BookingFinal() {
  const { paisOrigen, airportOrigen, paisDestino, airportDestino, fecha, passengers } = useLocalSearchParams();

  const handleSave = async () => {
    try {
      const user = auth.currentUser;

      if (!user) {
        Alert.alert("Error", "No hay un usuario logueado.");
        return;
      }

     
      await addDoc(collection(database, "vuelos"), {
        uid: user.uid,          
        paisOrigen,
        airportOrigen,
        paisDestino,
        airportDestino,
        fecha,
        passengers,
        createdAt: serverTimestamp(), 
      });

      Alert.alert("Éxito", "Vuelo guardado correctamente.");
      router.push("/misVuelos"); 
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "No se pudo guardar el vuelo.");
    }
  };

  return (
    <SafeAreaView>
      <View>
        <Flights
          paisOrigen={paisOrigen}
          airportOrigen={airportOrigen}
          paisDestino={paisDestino}
          airportDestino={airportDestino}
          selectedDate={fecha}
          passengers={passengers}
        />
      </View>

      <View>
        <Text style={{ marginTop: 20, fontSize: 22, fontWeight: 'bold' }}>Your request was received.</Text>
      </View>


      <View>
        <TouchableOpacity style={style.touchsingup} onPress={handleSave}>
          <Text style={style.btnsingUp}>Finish</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
