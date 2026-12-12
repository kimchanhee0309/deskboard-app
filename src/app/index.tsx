import { Link } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AdminHomeScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="dark" />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.brand}>DeskBoard</Text>
          <Text style={styles.subtitle}>내 공간을 위한 작은 화면</Text>
        </View>

        <View style={styles.intro}>
          <Text style={styles.eyebrow}>디스플레이 관리</Text>

          <Text style={styles.title}>내 화면에{"\n"}무엇을 띄워볼까요?</Text>

          <Text style={styles.description}>
            아이패드를 연결하고, 원하는 문구와 화면을 보내보세요.
          </Text>
        </View>

        <View style={styles.card}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>연결된 기기 없음</Text>
          </View>

          <Text style={styles.cardTitle}>첫 번째 디스플레이를 연결해요</Text>

          <Text style={styles.description}>
            연결한 화면의 콘텐츠와 적용 상태를 여기서 관리할 수 있어요.
          </Text>

          <Pressable
            disabled
            accessibilityRole="button"
            accessibilityState={{ disabled: true }}
            style={styles.disabledButton}
          >
            <Text style={styles.disabledButtonText}>기기 연결 · 준비 중</Text>
          </Pressable>
        </View>

        <View style={styles.previewCard}>
          <Text style={styles.eyebrow}>먼저 둘러보기</Text>

          <Text style={styles.cardTitle}>아이패드에는 이렇게 보여요</Text>

          <Text style={styles.description}>
            디스플레이에 표시할 문구의 예시를 확인해보세요.
          </Text>

          <Link href="/display" asChild>
            <Pressable
              style={({ pressed }) => [
                styles.primaryButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.primaryButtonText}>
                디스플레이 미리보기 →
              </Text>
            </Pressable>
          </Link>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F4F6FA",
  },
  content: {
    width: "100%",
    maxWidth: 760,
    alignSelf: "center",
    padding: 24,
    paddingBottom: 48,
    gap: 24,
  },
  header: {
    paddingVertical: 12,
    gap: 6,
  },
  brand: {
    color: "#2563EB",
    fontSize: 24,
    fontWeight: "800",
  },
  subtitle: {
    color: "#64748B",
    fontSize: 14,
  },
  intro: {
    paddingVertical: 12,
    gap: 12,
  },
  eyebrow: {
    color: "#2563EB",
    fontSize: 13,
    fontWeight: "700",
  },
  title: {
    color: "#0F172A",
    fontSize: 34,
    fontWeight: "800",
    lineHeight: 46,
  },
  description: {
    color: "#64748B",
    fontSize: 15,
    lineHeight: 25,
  },
  card: {
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    backgroundColor: "#FFFFFF",
    padding: 24,
    gap: 16,
  },
  badge: {
    alignSelf: "flex-start",
    borderRadius: 20,
    backgroundColor: "#F1F5F9",
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  badgeText: {
    color: "#475569",
    fontSize: 12,
    fontWeight: "600",
  },
  cardTitle: {
    color: "#0F172A",
    fontSize: 21,
    fontWeight: "700",
    lineHeight: 30,
  },
  disabledButton: {
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    backgroundColor: "#E2E8F0",
    padding: 14,
  },
  disabledButtonText: {
    color: "#64748B",
    fontSize: 15,
    fontWeight: "700",
  },
  previewCard: {
    borderRadius: 24,
    backgroundColor: "#EAF1FF",
    padding: 24,
    gap: 16,
  },
  primaryButton: {
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    backgroundColor: "#2563EB",
    padding: 14,
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  pressed: {
    opacity: 0.8,
  },
});
