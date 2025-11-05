import React, { useState } from "react";
import { Text, TextInput, View, FlatList, TouchableOpacity, Button, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { listAirport } from "@/constants/data"; 
import { style } from "@/styles/style"; 
import { router } from "expo-router";

export default function Bookinguno() {
  const [location, setLocation] = useState('');
  const [selectedOrigen, setSelectedOrigen] = useState<{ paisOrigen: string; airportOrigen: string } | null>(null);



  const filtered = listAirport.filter(item =>
    item.Pais.toLowerCase().includes(location.toLowerCase())
  );

  const handleSelect = (item: { Pais: string; Airport: string }) => {
    setLocation(item.Pais);
    setSelectedOrigen({ paisOrigen: item.Pais, airportOrigen: item.Airport });
  };


  const handleNext = () => {
    let selected = selectedOrigen;

    if (!selected) {
      const match = listAirport.find(item => item.Pais.toLowerCase() === location.toLowerCase());
      if (match) {
        selected = { paisOrigen: match.Pais, airportOrigen: match.Airport };
        setSelectedOrigen(selected);
      }
    }

    if (selected) {
      router.push(`/bookingdos?paisOrigen=${selected.paisOrigen}&airportOrigen=${selected.airportOrigen}`);
    } else {
      Alert.alert('Error', 'Selecciona un país válido de la lista.');
    }
  };



  return (
    <SafeAreaView style={{ flex: 1, padding: 20 }}>
      <Text style={style.label}>Where are you now?</Text>
      <TextInput
        value={location}
        onChangeText={(text) => {
          setLocation(text);
          setSelectedOrigen(null);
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

      <View style={{ marginTop: 20 }}>
        <Button title="Next" onPress={handleNext} />
      </View>
    </SafeAreaView>
  );
}
