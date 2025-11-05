import { Checkbox } from 'react-native-paper';
import { SafeAreaView } from "react-native-safe-area-context";
import { Text, View, TextInput, TouchableOpacity, Button, Alert } from "react-native";
import { style } from "@/styles/style";
import React from "react";
import Entypo from '@expo/vector-icons/Entypo';
import { router } from 'expo-router';

import { auth, database } from "../src/config/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

export default function index() {
  const [ocultar, setOcultar] = React.useState(true);
  const [primerbox, setPrimerbox] = React.useState(false);
  const [segundobox, setSegundobox] = React.useState(true);

  const [nombre, setName] = React.useState('');
  const [email, setCorreo] = React.useState('');
  const [contraseña, setPassword] = React.useState('');

  const handleSave = async () => {
    if (!email || !contraseña || !nombre) {
      Alert.alert("Campos incompletos", "Por favor llena todos los campos requeridos.");
      return;
    }

    if (!primerbox) {
      Alert.alert("Términos", "Debes aceptar los términos y condiciones.");
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, contraseña);
      const user = userCredential.user;

      await setDoc(doc(database, "users", user.uid), {
        nombre,
        email,
        createdAt: new Date(),
        subscribe: segundobox,
      });

      Alert.alert("Registro exitoso", `Bienvenido ${nombre}`);
      router.push("/misVuelos");
    } catch (error) {
      console.error(error);
      let mensaje = "Ocurrió un error al registrarte.";
      Alert.alert("Error de registro", mensaje);
    }
  };

  return (
    <SafeAreaView>
      <View>
        <Text style={style.titulosing}>Sign Up</Text>

        <View>
          <Text style={style.textcuestionario}>Nombre</Text>
          <TextInput style={style.inputcuestionario} onChangeText={setName} value={nombre} placeholder='Carlos Espinosa' />
        </View>

        <View>
          <Text style={style.textcuestionario}>Correo *</Text>
          <TextInput style={style.inputcuestionario} onChangeText={setCorreo} value={email} placeholder='correo@ejemplo.com' />
        </View>

        <View style={{ position: 'relative' }}>
          <Text style={style.textcuestionario}>Contraseña *</Text>
          <TextInput
            style={style.inputcuestionario}
            onChangeText={setPassword}
            value={contraseña}
            secureTextEntry={ocultar}
            placeholder="Ingresa tu contraseña"
          />
          <TouchableOpacity onPress={() => setOcultar(!ocultar)} style={style.eyeButton}>
            <Entypo
              name={ocultar ? 'eye' : 'eye-with-line'}
              size={20}
              color="gray"
            />
          </TouchableOpacity>
          <Text style={style.textAdicional}>
            Usa 8 o más caracteres con números, letras y símbolos
          </Text>
        </View>

        <View style={style.checkboxContainer}>
          <Checkbox
            status={primerbox ? 'checked' : 'unchecked'}
            onPress={() => setPrimerbox(!primerbox)}
          />
          <Text style={style.textcheck}>I agree to the Terms and Privacy Policy *</Text>
        </View>
        <View style={style.checkboxContainer}>
          <Checkbox
            status={segundobox ? 'checked' : 'unchecked'}
            onPress={() => setSegundobox(!segundobox)}
          />
          <Text style={style.textcheck}>Subscribe for select product updates *</Text>
        </View>

        <View>
          <TouchableOpacity style={style.nextButton} onPress={handleSave}>
            <Text style={style.nextButtonText}>Sign Up</Text>
          </TouchableOpacity>
        </View>


        <View>
          <Text style={style.textAdicional}> or </Text>
        </View>

        <View>
          <TouchableOpacity style={style.touchsingup} onPress={() => router.push('/logIn')}>
            <Text style={style.btnsingUp}>Already have an account? Log In</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
