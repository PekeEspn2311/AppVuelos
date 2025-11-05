import { SafeAreaView } from "react-native-safe-area-context";
import { Text, TextInput, View, TouchableOpacity, Alert, Button } from 'react-native';
import React from "react";
import { style } from '../styles/style';
import { router } from "expo-router";
import Entypo from "@expo/vector-icons/Entypo";

import { auth } from "../src/config/firebase"; 
import { signInWithEmailAndPassword } from "firebase/auth";

export default function logIn() {

    const [correo, setCorreo] = React.useState('');
    const [contraseña, setContraseña] = React.useState('');
    const [ocultar, setOcultar] = React.useState(true);

    const handleLogin = async () => {
        if (!correo || !contraseña) {
            Alert.alert("Campos incompletos", "Por favor ingresa tu correo y contraseña.");
            return;
        }

        try {
            const userCredential = await signInWithEmailAndPassword(auth, correo, contraseña);
            const user = userCredential.user;
            Alert.alert("Inicio exitoso", `Bienvenido de nuevo!`);
            router.push("/misVuelos"); // Redirige a la pantalla de vuelos
        } catch (error) {
            console.error(error);
            let mensaje = "Ocurrió un error al iniciar sesión.";
            Alert.alert("Error de inicio", mensaje);
        }
    };

    return (
        <SafeAreaView>
            <View>
                <Text style={style.titulosing}>Log In</Text>

                <View>
                    <Text style={style.textcuestionario}>Correo</Text>
                    <TextInput
                        style={style.inputcuestionario}
                        onChangeText={setCorreo}
                        value={correo}
                        placeholder='@outlook.com'
                    />
                </View>

                <View style={{ position: 'relative' }}>
                    <Text style={style.textcuestionario}>Contraseña</Text>
                    <TextInput
                        style={style.inputcuestionario}
                        onChangeText={setContraseña}
                        value={contraseña}
                        secureTextEntry={ocultar}
                        placeholder="Ingresa tu contraseña"
                    />
                    <TouchableOpacity onPress={() => setOcultar(!ocultar)} style={style.eyeButton}>
                        <Entypo name={ocultar ? 'eye' : 'eye-with-line'} size={20} color="gray" />
                    </TouchableOpacity>
                </View>
                <View>
                    <TouchableOpacity style={style.nextButton} onPress={handleLogin}>
                        <Text style={style.nextButtonText}>Iniciar Sesión</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}
