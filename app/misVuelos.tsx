import { router } from 'expo-router';
import { Text, TouchableOpacity, View, ActivityIndicator, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import Flights from '@/components/flights';
import React, { useEffect, useState } from 'react';
import {style} from '@/styles/style'

import { auth, database } from '../src/config/firebase';
import { collection, onSnapshot, query, where } from 'firebase/firestore';

export default function MisVuelos() {
  const [flights, setFlights] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribeAuth = auth.onAuthStateChanged((user) => {
      if (user) {
        const q = query(collection(database, "vuelos"), where("uid", "==", user.uid));
        const unsubscribeSnapshot = onSnapshot(q, (snapshot) => {
          const vuelosData: any[] = [];
          snapshot.forEach((doc) => {
            vuelosData.push(doc.data());
          });
          setFlights(vuelosData);
          setLoading(false);
        });

        return () => unsubscribeSnapshot();
      } else {
        setFlights([]);
        setLoading(false);
      }
    });

    return () => unsubscribeAuth();
  }, []);

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#007bff" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, padding: 16 }}>
      <View>
        <Text style={style.titulosing}>My Flights</Text>
      </View>
      

      {flights.length === 0 ? (
        <Text>Todavía no tienes vuelos registrados</Text>
      ) : (
        <ScrollView>
          {flights.map((item, index) => {
            if (!item || !item.airportOrigen) return null;

            return (
              <View
                key={index}
                style={{ borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, marginBottom: 12 }}
              >
                <Flights
                  paisOrigen={item.paisOrigen || ""}
                  airportOrigen={item.airportOrigen || ""}
                  paisDestino={item.paisDestino || ""}
                  airportDestino={item.airportDestino || ""}
                  selectedDate={item.fecha || ""}
                  passengers={item.passengers || ""}
                />
              </View>
            );
          })}
        </ScrollView>
      )}
      <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: 16 }}>
        <TouchableOpacity onPress={() => router.push('/bookinguno')}>
          <Ionicons name="add-circle" size={80} color='#007bff' />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
