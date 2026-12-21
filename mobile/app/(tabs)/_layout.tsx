import { Tabs } from 'expo-router';

// 화면 아래 탭 메뉴 3개
export default function TabsLayout() {
  return (
    <Tabs>
      <Tabs.Screen name="index" options={{ title: '채팅' }} />
      <Tabs.Screen name="discover" options={{ title: '찾기' }} />
      <Tabs.Screen name="me" options={{ title: '내 정보' }} />
    </Tabs>
  );
}
