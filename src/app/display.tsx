import { Link } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function DisplayScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="light" />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.brand}>DESKBOARD</Text>

          <Link href="/" replace asChild>
            <Pressable style={styles.backButton}>
              <Text style={styles.backButtonText}>관리자로 돌아가기</Text>
            </Pressable>
          </Link>
        </View>

        <View style={styles.message}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>미리보기</Text>
          </View>

          <Text style={styles.title}>당신의 공간에,{"\n"}당신의 메시지를.</Text>

          <Text style={styles.body}>
            오늘의 목표, 소중한 메모, 기분 좋은 한마디.{"\n"}이 화면에 원하는
            내용을 띄워보세요.
          </Text>
        </View>

        <Text style={styles.footer}>현재는 예시 문구를 표시하고 있어요.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#0F172A",
  },
  content: {
    flexGrow: 1,
    width: "100%",
    maxWidth: 1100,
    alignSelf: "center",
    padding: 24,
    gap: 32,
  },
  header: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
  },
  brand: {
    color: "#94A3B8",
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 3,
  },
  backButton: {
    minHeight: 44,
    justifyContent: "center",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#475569",
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  backButtonText: {
    color: "#CBD5E1",
    fontSize: 13,
    fontWeight: "600",
  },
  message: {
    flex: 1,
    justifyContent: "center",
    paddingVertical: 32,
    gap: 24,
  },
  badge: {
    alignSelf: "flex-start",
    borderRadius: 20,
    backgroundColor: "#1E293B",
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  badgeText: {
    color: "#93C5FD",
    fontSize: 13,
    fontWeight: "700",
  },
  title: {
    color: "#F8FAFC",
    fontSize: 44,
    fontWeight: "800",
    lineHeight: 60,
  },
  body: {
    color: "#CBD5E1",
    fontSize: 19,
    lineHeight: 32,
  },
  footer: {
    color: "#94A3B8",
    fontSize: 13,
    lineHeight: 22,
    paddingBottom: 12,
  },
});
