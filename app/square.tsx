import {
  TouchableOpacity,
  Text,
  View,
  StyleSheet,
  TextInput,
} from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import { FontAwesome6 } from "@expo/vector-icons";

export default function Square() {
  const router = useRouter();

  const [width, setWidth] = useState(0);
  const [lenght, setLenght] = useState(0);
  const [area, setArea] = useState(0);

  function calSquare() {
    setArea(width * lenght);
  }

  return (
    <View style={styles.body}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.navButton}
          onPress={() => router.navigate("..")}
        >
          <FontAwesome6 name="chevron-left" size={18} />
          <Text style={styles.navText}>กลับ</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navButton}
          onPress={() => router.navigate("/page3")}
        >
          <Text style={styles.navText}>หน้า 3</Text>
          <FontAwesome6 name="angle-right" size={18} />
        </TouchableOpacity>
      </View>

      {/* Content */}
      <View style={styles.container}>
        <Text style={styles.mainTitle}>คำนวณพื้นที่สี่เหลี่ยม</Text>

        <View style={styles.resultBox}>
          <Text style={styles.textResult}>
            กว้าง {width} ซม.
          </Text>
          <Text style={styles.textResult}>
            ยาว {lenght} ซม.
          </Text>
          <Text style={styles.textResultBold}>
            พื้นที่ = {area} ตร.ซม.
          </Text>
        </View>

        <TextInput
          value={width.toString()}
          onChangeText={(w) => setWidth(Number(w))}
          style={styles.textInput}
          placeholder="ความกว้าง"
          keyboardType="numeric"
        />

        <TextInput
          value={lenght.toString()}
          onChangeText={(l) => setLenght(Number(l))}
          style={styles.textInput}
          placeholder="ความยาว"
          keyboardType="numeric"
        />

        <TouchableOpacity style={styles.button} onPress={calSquare}>
          <Text style={styles.textButton}>คำนวณ</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f6f6f6",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  navButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#eaeaea",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
  },

  navText: {
    fontSize: 16,
    fontWeight: "600",
  },

  container: {
    flex: 1,
    alignItems: "center",
    gap: 18,
  },

  mainTitle: {
    fontSize: 26,
    fontWeight: "700",
  },

  resultBox: {
    width: "90%",
    backgroundColor: "#ffffff",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    gap: 5,
  },

  textResult: {
    fontSize: 18,
  },

  textResultBold: {
    fontSize: 20,
    fontWeight: "700",
    marginTop: 5,
  },

  textInput: {
    width: "90%",
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fff",
    fontSize: 16,
  },

  button: {
    marginTop: 10,
    paddingVertical: 14,
    paddingHorizontal: 40,
    backgroundColor: "#c7f0d8",
    borderRadius: 12,
  },

  textButton: {
    fontSize: 18,
    fontWeight: "700",
  },
});
