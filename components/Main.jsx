import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TextInput,
  ActivityIndicator,
  TouchableOpacity,
  KeyboardAvoidingView,
  Pressable,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Card from "./Card";

export default function Main({ navigation }) {
  const [cards, setCards] = useState([
    { id: 1, titulo: "ejemplo1", descripcion: "descripcion ej" },
  ]);

  const handleCreate = ({ titulo, descripcion }) => {
    setCards([...cards, { id: Date.now(), titulo, descripcion }]);
  };

  const handleDelete = (id) => {
    setCards(cards.filter((item) => item.id !== id));
  };

  const handleEdit = (id, titulo, descripcion) => {
    setCards(
      cards.map((item) =>
        item.id === id ? { id, titulo, descripcion } : item,
      ),
    );
  };

  const insets = useSafeAreaInsets();

  return (
    <View
      className="flex-1 bg-gray-950"
      style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}
    >
      <KeyboardAvoidingView behavior="height" style={{ flex: 1 }}>
        {/* <ActivityIndicator size={"large"} color={"#fff"} /> */}

        <ScrollView>
          {cards.map((item) => (
            <Card
              id={item.id}
              key={item.id}
              titulo={item.titulo}
              descripcion={item.descripcion}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))}
        </ScrollView>

        <Pressable
          className="m-4 bg-indigo-600 rounded-x1 p4 items-center"
          onPress={() => {
            navigation.navigate("form", { onCreate: handleCreate });
          }}
        >
          <Text>Nueva</Text>
        </Pressable>
      </KeyboardAvoidingView>
    </View>
  );
}
