import { TouchableOpacity, Text, View, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { FontAwesome6 } from "@expo/vector-icons";

export default function App() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.mainTitle}>โปรแกรมคำนวณ</Text>
      <Text style={styles.subTitle}>เลือกเมนูที่ต้องการ</Text>

      <TouchableOpacity
        style={styles.menuButton}
        onPress={() => router.navigate("/square")}
      >
        <FontAwesome6 name="vector-square" size={20} />
        <Text style={styles.textButton}>พื้นที่สี่เหลี่ยม</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.menuButton}
        onPress={() => router.navigate("/page3")}
      >
        <FontAwesome6 name="percent" size={20} />
        <Text style={styles.textButton}>คำนวณพื้นที่ทรงกลม</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f6f6f6",
    gap: 15,
  },

  mainTitle: {
    fontSize: 32,
    fontWeight: "700",
  },

  subTitle: {
    fontSize: 18,
    color: "#666",
    marginBottom: 20,
  },

  menuButton: {
    width: "90%",
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: "#fcd9d7",
    borderRadius: 14,
  },

  textButton: {
    fontSize: 20,
    fontWeight: "700",
  },
});
