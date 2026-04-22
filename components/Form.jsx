import {
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Pressable,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useState, useEffect } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Form({ route, navigation }) {
  const [tituloInput, setTituloInput] = useState("");
  const [descripcionInput, setDescripcionInput] = useState("");
  const { onCreate, onEdit, id, titulo, descripcion } = route.params ?? {};

  const insets = useSafeAreaInsets();

  useEffect(() => {
    if (titulo) setTituloInput(titulo);
    if (descripcion) setDescripcionInput(descripcion);
  }, []);

  const handelSubmit = () => {
    if (onEdit) {
      onEdit(id, tituloInput, descripcionInput);
    } else {
      onCreate({ titulo: tituloInput, descripcion: descripcionInput });
    }
    navigation.goBack();
  };
  return (
    <View className="flex-1 bg-gray-950 " style={{ paddingTop: insets.top }}>
      <Pressable
        className="absolute top-4 left-4 p-2 pt-4"
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="chevron-back" size={24} color="#4F46E5" />
      </Pressable>
      <View className=" bg-gray-800 rounded-2xl p-4 m-4 mt-10">
        <TextInput
          className="bg-gray-700 rounded-xl p-3 text-white mb-3"
          value={tituloInput}
          onChangeText={setTituloInput}
          multiline={true}
          numberOfLines={6}
          textAlignVertical="top"
        />
        <TextInput
          className="text-gray-400 h-40"
          value={descripcionInput}
          onChangeText={setDescripcionInput}
          multiline={true}
          numberOfLines={6}
          textAlignVertical="top"
        />
        <TouchableOpacity
          className="bg-green-600 rounded-xl p-4 items-center"
          onPress={handelSubmit}
        >
          <Text>Guardar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
