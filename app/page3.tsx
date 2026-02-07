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

export default function SphereSurface() {
  const router = useRouter();

  const [radius, setRadius] = useState("");
  const [area, setArea] = useState(0);

  function calSurfaceArea() {
    const r = Number(radius);
    if (!r || r <= 0) {
      setArea(0);
      return;
    }

    const result = 4 * Math.PI * r * r;
    setArea(result);
  }

  return (
    <View style={styles.body}>
      {/* ปุ่มกลับ */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.navigate("..")}
      >
        <FontAwesome6 name="chevron-left" size={18} />
        <Text style={styles.backText}>กลับหน้าแรก</Text>
      </TouchableOpacity>

      <View style={styles.container}>
        <Text style={styles.mainTitle}>คำนวณพื้นที่ทรงกลม</Text>

        <Text style={styles.formula}>สูตร: 4 × π × r²</Text>

        <TextInput
          value={radius}
          onChangeText={setRadius}
          style={styles.textInput}
          placeholder="รัศมี (r)"
          keyboardType="numeric"
        />

        <TouchableOpacity style={styles.button} onPress={calSurfaceArea}>
          <Text style={styles.textButton}>คำนวณ</Text>
        </TouchableOpacity>

        <View style={styles.resultBox}>
          <Text style={styles.textResult}>
            พื้นที่ผิว = {area.toFixed(2)}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#eaeaea",
    padding: 12,
    borderRadius: 10,
    alignSelf: "flex-start",
  },
  backText: {
    fontSize: 16,
    fontWeight: "600",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
  },
  mainTitle: {
    fontSize: 28,
    fontWeight: "700",
  },
  formula: {
    fontSize: 18,
    color: "#555",
  },
  textInput: {
    width: "80%",
    padding: 15,
    borderRadius: 10,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#ccc",
    fontSize: 16,
  },
  button: {
    paddingVertical: 14,
    paddingHorizontal: 40,
    backgroundColor: "#c7f0d8",
    borderRadius: 12,
  },
  textButton: {
    fontSize: 18,
    fontWeight: "700",
  },
  resultBox: {
    marginTop: 10,
    padding: 15,
    backgroundColor: "#eef9ff",
    borderRadius: 12,
  },
  textResult: {
    fontSize: 20,
    fontWeight: "600",
  },
});
