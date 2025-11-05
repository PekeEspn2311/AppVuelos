import React, { useState } from "react";
import { Text, TextInput, View, FlatList, TouchableOpacity, Button, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { listAirport } from "@/constants/data"; 
import { style } from "@/styles/style";
import { router, useLocalSearchParams } from "expo-router";
import Flights from "@/components/flights";

export default function Bookinguno() {

  const { paisOrigen, airportOrigen } = useLocalSearchParams();
  
  const [location, setLocation] = useState('');
  
  const [selectedDestino, setSelectedDestino] = useState<{ paisDestino: string; airportDestino: string } | null>(null);

  console.log(paisOrigen);
  console.log(airportOrigen)

  const filtered = listAirport.filter(item =>
    item.Pais.toLowerCase().includes(location.toLowerCase())
  );

  const handleSelect = (item: { Pais: string; Airport: string }) => {
    setLocation(item.Pais);
    setSelectedDestino({ paisDestino: item.Pais, airportDestino: item.Airport });
  };

  const handleNext = () => {
  let selected = selectedDestino;

  
  if (!selected) {
    const match = listAirport.find(item => item.Pais.toLowerCase() === location.toLowerCase());
    if (match) {
      selected = { paisDestino: match.Pais, airportDestino: match.Airport };
      setSelectedDestino(selected);
    }
  }

  if (selected) {
    router.push(
  `/bookingfecha?paisOrigen=${paisOrigen}&airportOrigen=${airportOrigen}&paisDestino=${selected.paisDestino}&airportDestino=${selected.airportDestino}`
);

  } else {
    Alert.alert('Error', 'Selecciona un país válido de la lista.');
  }
};


  return (
    <SafeAreaView style={{ flex: 1, padding: 20 }}>
      <View>
        <Flights  paisOrigen={paisOrigen} airportOrigen={airportOrigen}/>
      </View>
      <View>
        <Text style={style.label}>Where wiil you be flying to?</Text>
      <TextInput
        value={location}
        onChangeText={(text) => {
          setLocation(text);
          setSelectedDestino(null); 
        }}
        placeholder="Select location"
        style={style.input}
      />
      {location.length > 0 && filtered.length > 0 && (
        <FlatList
          data={filtered}
          keyExtractor={(_, i) => i.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => handleSelect(item)} style={style.suggestionItem}>
              <Text style={style.suggestionText}>{item.Pais} ({item.Airport})</Text>
            </TouchableOpacity>
          )}
          style={style.suggestionList}
        />
      )}

      </View>
      

      

      <View style={{ marginTop: 20 }}>
        <Button title="Next" onPress={handleNext} />
      </View>
    </SafeAreaView>
  );
}
