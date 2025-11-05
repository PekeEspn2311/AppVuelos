import { View, Text } from "react-native";
import Entypo from "@expo/vector-icons/Entypo";
import { style } from "@/styles/style";

export default function Flights({
  paisOrigen,
  airportOrigen,
  paisDestino,
  airportDestino,
  selectedDate,
  passengers,
}: any) {
  return (
    <View style={style.flightsContainer}>
      <View style={style.componente}>
        <View style={style.componenteorigenas}>
          <Text style={style.textairport}>{airportOrigen}</Text>
          <Text style={style.textpais}>{paisOrigen}</Text>
        </View>

        <View style={style.componenteicon}>
          <Entypo name="aircraft" size={28} color="#007bff" />
        </View>

        <View style={style.componentedestino}>
          <Text style={style.textairport}>{airportDestino}</Text>
          <Text style={style.textpais}>{paisDestino}</Text>
        </View>
      </View>

      <View
        style={{
          height: 1,
          backgroundColor: "#e0e0e0",
          marginHorizontal: 16,
          marginVertical: 4,
        }}
      />


      <View style={style.componentefecha}>
        <Text style={style.textfecha}>{selectedDate}</Text>
        <Text style={style.textpasajeros}>{passengers} passengers</Text>
      </View>
    </View>
  );
}
