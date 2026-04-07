import { useNavigation } from "@react-navigation/native";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Pressable,
  Alert,
} from "react-native";

export default function ({ id, onDelete, titulo, descripcion, onEdit }) {
  const navigation = useNavigation();
  return (
    <Pressable
      onPress={() => {
        navigation.navigate("form", {
          id,
          titulo,
          descripcion,
          onEdit,
        });
      }}
      onLongPress={() =>
        Alert.alert(
          "¿Deseas eliminar esta nota?",
          "Si borras esta nota perderas todo el contenido y no se podrá recuperar",
          [
            {
              text: "cancel",
              onPress: () => console.log("cancelado"),
            },
            { text: "yes", onPress: () => onDelete(id) },
          ],
        )
      }
    >
      <View className="bg-gray-800 rounded-2xl p-4 mb-3 mx-4">
        <Text className="text-white font-bold text-base">{titulo}</Text>
        <Text className="text-gray-400 text-sm mt-1">{descripcion}</Text>
      </View>
    </Pressable>
  );
}
