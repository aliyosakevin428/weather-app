import { View } from "react-native";

export default function GlassCard({ children }: any) {
  return (
    <View
      style={{
        width: "100%",
        padding: 15,
        borderRadius: 20,
        backgroundColor: "rgba(255,255,255,0.2)",
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.3)",
        marginTop: 15,
      }}>
      {children}
    </View>
  );
}
