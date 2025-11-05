import { StyleSheet } from "react-native";

export const style = StyleSheet.create({
  titulosing: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 40,
    marginBottom: 20,
    color: '#007bff',
  },

  textcuestionario: {
    fontSize: 16,
    marginBottom: 6,
    color: '#555',
    marginLeft: 20,
  },

  inputcuestionario: {
    height: 48,
    borderColor: '#000',
    borderWidth: 1,
    borderRadius: 8,
    marginHorizontal: 20,
    paddingHorizontal: 12,
    marginBottom: 16,
    fontSize: 16,
    backgroundColor: '#fff',
  },

  inputPasswordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#000',
    borderWidth: 1,
    borderRadius: 8,
    marginHorizontal: 20,
    marginBottom: 16,
    paddingRight: 10,
    backgroundColor: '#fff',
  },

  inputPassword: {
    flex: 1,
    width: 100,
    height: 48,
    paddingHorizontal: 12,
    fontSize: 16,
  },

  eyeIcon: {
    paddingHorizontal: 5,
  },

  container: {
    padding: 20,
    backgroundColor: 'white',
  },

  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 10,
  },

  textcheck: {
    fontSize: 14,
    color: '#444',
    flexShrink: 1,
    marginLeft: 8,
  },

  touchsingup: {
    backgroundColor: '#007bff',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginHorizontal: 20,
    marginTop: 16,
    alignItems: 'center',
  },

  btnsingUp: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },

  eyeButton: {
    position: 'absolute',
    right: 30,
    top: 42,
    zIndex: 1,
  },

  textAdicional: {
    textAlign: 'center',
    color: '#000',
    fontSize: 14,
    marginVertical: 8,
  },

  inputPasswordlogin: {},

  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
    marginLeft: 4,
  },

  input: {
    height: 48,
    borderColor: '#000',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    backgroundColor: '#fff',
    marginBottom: 10,
  },

  suggestionList: {
    maxHeight: 150,
    marginTop: 4,
  },

  suggestionItem: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderColor: '#eee',
    backgroundColor: '#f9f9f9',
  },

  suggestionText: {
    fontSize: 16,
    color: '#333',
  },

  nextButton: {
    backgroundColor: '#007bff',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginHorizontal: 20,
    marginTop: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },

  nextButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  // 📅 NUEVOS estilos para la pantalla de fecha (bookingfecha)
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  buttonContainer: {
    marginTop: 20,
  },

  componenteorigen: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: 60,
  },

  // ✈️ Estilos para el componente de vuelos (actualizados)
  flightsContainer: {
    backgroundColor: '#fff',
    borderRadius: 0,
    marginHorizontal: 12,
    marginTop: 8,
    overflow: 'hidden',
    borderBottomWidth: 1,
    borderColor: '#e0e0e0',
  },

  componente: {
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  componenteorigenas: {
    flex: 1,
    alignItems: 'flex-start',
  },

  componentedestino: {
    flex: 1,
    alignItems: 'flex-end',
  },

  componenteicon: {
    width: 40,
    alignItems: 'center',
  },

  textairport: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },

  textpais: {
    fontSize: 13,
    color: '#888',
  },

  // 📅 Línea inferior con fecha y pasajeros
  componentefecha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 8,
  },

  textfecha: {
    fontSize: 13,
    color: '#000',
  },

  textpasajeros: {
    fontSize: 13,
    color: '#000',
  },

  passengerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 10,
    color: "#333",
    marginLeft: 10,
  },

  passengerScroll: {
    paddingHorizontal: 10,
    alignItems: "center",
  },

  passengerNumber: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "#007bff",
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 8,
  },

  passengerSelected: {
    backgroundColor: "#007bff",
  },

  passengerNumberText: {
    fontSize: 18,
    color: "#007bff",
    fontWeight: "bold",
  },

  passengerSelectedText: {
    color: "#fff",
  },
});
