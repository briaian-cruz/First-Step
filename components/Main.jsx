import { useState, useEffect, useRef } from "react";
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
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Card from "./Card";

export default function Main({ navigation }) {
  const [cards, setCards] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const firstRender = useRef(true);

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

  useEffect(() => {
    const setData = async () => {
      try {
        if (firstRender.current == true) {
          firstRender.current = false;
          return;
        }
        await AsyncStorage.setItem("cards", JSON.stringify(cards));
      } catch (error) {
        console.log(error);
      }
    };
    setData();
  }, [cards]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const valueStr = await AsyncStorage.getItem("cards");
        const value = JSON.parse(valueStr);
        if (valueStr == null) {
          setCards([
            {
              id: 1,
              titulo: "Nota de ejemplo",
              descripcion:
                "Esta es tu primera nota. Podés crear las tuyas con el botón '+' de abajo. Para editar solo entras a la nota y modificas el texto. Para eliminar manten apretada la nota que quieras borrar ",
            },
          ]);
        } else {
          setCards(value);
        }
      } catch (error) {
        console.log(error);
      }
      setIsLoading(false);
    };
    loadData();
  }, []);

  return (
    <View
      className="flex-1 bg-gray-950"
      style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}
    >
      {isLoading ? (
        <ActivityIndicator
          size={"large"}
          color={"#fff"}
          className="justify-center"
        />
      ) : (
        <KeyboardAvoidingView behavior="height" style={{ flex: 1 }}>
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
            className="absolute bottom-6 self-center bg-indigo-600 rounded-full w-14 h-14 flex items-center justify-center"
            onPress={() => {
              navigation.navigate("form", { onCreate: handleCreate });
            }}
          >
            <FontAwesome6 name="add" size={24} color="black" />
          </Pressable>
        </KeyboardAvoidingView>
      )}
    </View>
  );
}
