import { useLocalSearchParams } from 'expo-router';
import { FlatList, Text, View } from 'react-native';
import MessageBubble from '../../src/components/MessageBubble';
import type { Message } from '../../src/types';

// TODO: Supabase에서 메시지 불러오기(실시간), 답장 입력창
export default function ChatRoom() {
  const { artistId } = useLocalSearchParams<{ artistId: string }>();
  const messages: Message[] = []; // 임시: 빈 목록

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={messages}
        keyExtractor={(m) => m.id}
        renderItem={({ item }) => <MessageBubble message={item} />}
        ListEmptyComponent={<Text style={{ textAlign: 'center', marginTop: 40 }}>채팅방 {artistId} (준비 중)</Text>}
      />
    </View>
  );
}
