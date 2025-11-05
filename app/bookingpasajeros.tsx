import Flights from "@/components/flights";
import { useLocalSearchParams, router } from "expo-router";
import { View, Text, TouchableOpacity, Button } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import React, { useState } from "react";

export default function bookingpasajeros() {
  const { paisOrigen, airportOrigen, paisDestino, airportDestino, fecha } = useLocalSearchParams();

  const [numPassengers, setNumPassengers] = useState(1);

  const handleNext = () => {
    router.push(`/bookingfinal?paisOrigen=${paisOrigen}&airportOrigen=${airportOrigen}&paisDestino=${paisDestino}&airportDestino=${airportDestino}&fecha=${fecha}&passengers=${numPassengers}`);
  };

  return (
    <SafeAreaView style={{ flex: 1, padding: 20 }}>
      <View >
        <Flights
          paisOrigen={paisOrigen}
          airportOrigen={airportOrigen}
          paisDestino={paisDestino}
          airportDestino={airportDestino}
          selectedDate={fecha}
        />
      </View>

      <Text style={{ marginTop: 20, fontSize: 22, fontWeight: 'bold' }}>
        How many passengers?
      </Text>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          marginTop: 20,
        }}
      >
        <TouchableOpacity
          onPress={() => setNumPassengers((prev) => (prev > 1 ? prev - 1 : 1))}
          style={{
            paddingHorizontal: 20,
            paddingVertical: 10,
            borderRadius: 5,
          }}
        >
          <Text style={{ fontSize: 30, color: "#555" }}>◀</Text>
        </TouchableOpacity>

        <Text
          style={{
            fontSize: 48,
            fontWeight: "bold",
            marginHorizontal: 30,
            minWidth: 40,
            textAlign: "center",
          }}
        >
          {numPassengers}
        </Text>

        <TouchableOpacity
          onPress={() => setNumPassengers((prev) => prev + 1)}
          style={{
            paddingHorizontal: 20,
            paddingVertical: 10,
            borderRadius: 5,
          }}
        >
          <Text style={{ fontSize: 30, color: "#555" }}>▶</Text>
        </TouchableOpacity>
      </View>

      <View style={{ marginTop: 40 }}>
        <Button title="Next" onPress={handleNext} />
      </View>
    </SafeAreaView>
  );
}
