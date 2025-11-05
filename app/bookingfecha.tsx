import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { router, useLocalSearchParams } from 'expo-router';
import { style } from '@/styles/style';
import Flights from "@/components/flights";
import { SafeAreaView } from "react-native-safe-area-context";



export default function bookingfecha() {

    const [selectedDate, setSelectedDate] = useState<string | null>(null);
    const { paisOrigen, airportOrigen, paisDestino, airportDestino } = useLocalSearchParams();



    console.log("Prueba 2 guardados")
    console.log(paisOrigen, airportOrigen);
    console.log(paisDestino, airportDestino)

    const handleDayPress = (day: { dateString: string }) => {
        setSelectedDate(day.dateString); 
        console.log('Fecha seleccionada:', day.dateString);
    };

    const handleNext = () => {
        if (selectedDate) {
            router.push(`/bookingpasajeros?paisOrigen=${paisOrigen}&airportOrigen=${airportOrigen}&paisDestino=${paisDestino}&airportDestino=${airportDestino}&fecha=${selectedDate}`
            );
        }
    };

    return (
        <SafeAreaView>
            <View>
                    <Flights  paisOrigen={paisOrigen} airportOrigen={airportOrigen} paisDestino={paisDestino} airportDestino={airportDestino}/>
                  </View>
            <Text style={style.title}>Select date</Text>
            <Calendar
                onDayPress={handleDayPress}
                markedDates={
                    selectedDate
                        ? {
                            [selectedDate]: {
                                selected: true,
                                marked: true,
                                selectedColor: "#007bff",
                            },
                        }
                        : {}
                }
                theme={{
                    selectedDayBackgroundColor: "#007bff",
                    arrowColor: "#007bff",
                }}
            />
            <View style={style.buttonContainer}>
                <Button
                    title="Next"
                    onPress={handleNext}
                    disabled={!selectedDate}
                    color={selectedDate ? "#007bff" : "#007bff"}
                />
            </View>
            
        </SafeAreaView>



    );
}