import {
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Pressable,
} from "react-native";
import { useState, useEffect } from "react";

export default function Form({ route, navigation }) {
  const [tituloInput, setTituloInput] = useState("");
  const [descripcionInput, setDescripcionInput] = useState("");
  const { onCreate, onEdit, id, titulo, descripcion } = route.params ?? {};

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
    <View className="flex-1 bg-gray-950">
      <View className=" bg-gray-800 rounded-2xl p-4 m-4">
        <Pressable className="p-4" onPress={() => navigation.goBack()}>
          <Text>Volver</Text>
        </Pressable>

        <TextInput
          className="bg-gray-700 rounded-xl p-3 text-white mb-3"
          value={tituloInput}
          onChangeText={setTituloInput}
          multiline={true}
          textAlignVertical="top"
        />
        <TextInput
          value={descripcionInput}
          onChangeText={setDescripcionInput}
          multiline={true}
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
