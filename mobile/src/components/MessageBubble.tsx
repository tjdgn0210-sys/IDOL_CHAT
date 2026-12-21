import { StyleSheet, Text, View } from 'react-native';
import type { Message } from '../types';

// 말풍선 하나. 아티스트 글은 왼쪽, 내 답장은 오른쪽에 보입니다.
export default function MessageBubble({ message }: { message: Message }) {
  const mine = message.kind === 'fan_reply';
  return (
    <View style={[styles.row, mine ? styles.right : styles.left]}>
      <View style={[styles.bubble, mine ? styles.mine : styles.artist]}>
        <Text style={mine ? styles.mineText : styles.artistText}>{message.content}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', marginVertical: 4, paddingHorizontal: 12 },
  left: { justifyContent: 'flex-start' },
  right: { justifyContent: 'flex-end' },
  bubble: { maxWidth: '78%', padding: 12, borderRadius: 16 },
  artist: { backgroundColor: '#F1F1F5' },
  mine: { backgroundColor: '#6C5CE7' },
  artistText: { color: '#111', fontSize: 16 },
  mineText: { color: '#fff', fontSize: 16 },
});
