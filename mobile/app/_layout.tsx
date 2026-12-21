import { Stack } from 'expo-router';

// 앱 전체 틀. 로그인 여부에 따라 화면을 나누는 일은 나중에 여기서 합니다.
export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="login" options={{ title: '로그인' }} />
      <Stack.Screen name="chat/[artistId]" options={{ title: '채팅' }} />
    </Stack>
  );
}
