import { DefaultTheme, Stack, ThemeProvider } from "expo-router";

export default function RootLayout() {
  return (
    <ThemeProvider value={DefaultTheme}>
      <Stack>
        <Stack.Screen
          name="index"
          options={{
            title: "DeskBoard 관리자",
            headerShown: false,
          }}
        />

        <Stack.Screen
          name="display"
          options={{
            title: "DeskBoard 디스플레이",
            headerShown: false,
          }}
        />
      </Stack>
    </ThemeProvider>
  );
}
