import { Modal, View, Pressable, ScrollView } from "react-native";
import { usePathname } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  Action,
  Avatar,
  Button,
  Label,
  artists,
  useDemo,
  useColors,
} from "../demo";
export default function ArtistSheet() {
  const d = useDemo(),
    id = d.selected,
    a = artists[id],
    c = useColors(),
    insets = useSafeAreaInsets();
  const inChat = usePathname() === "/chat/" + id;
  if (!a) return null;
  const close = () => d.profile(-1);
  const subscribed = d.ids.includes(id);
  return (
    <Modal transparent animationType="slide" onRequestClose={close}>
      <View
        style={{
          flex: 1,
          justifyContent: "flex-end",
          backgroundColor: "#100c204d",
        }}
      >
        <Pressable
          accessibilityLabel="배경 닫기"
          onPress={close}
          style={{ position: "absolute", inset: 0 }}
        />
        <View
          style={{
            width: "100%",
            maxWidth: 540,
            alignSelf: "center",
            maxHeight: "88%",
            backgroundColor: c.bg,
            borderTopLeftRadius: 28,
            borderTopRightRadius: 28,
            paddingBottom: Math.max(insets.bottom, 18),
          }}
        >
          <View
            style={{ alignItems: "flex-end", paddingRight: 18, paddingTop: 14 }}
          >
            <Action icon="close" label="프로필 닫기" press={close} />
          </View>
          <ScrollView
            contentContainerStyle={{ paddingHorizontal: 22, gap: 14 }}
          >
            <View style={{ alignItems: "center", gap: 7 }}>
              <Avatar id={id} size={94} />
              <Label bold size={26}>
                {a.name}
              </Label>
              <Label tint bold>
                {a.group}
              </Label>
              <Label>
                {
                  [
                    "오늘도 행복하자 🐰",
                    "무대에서 만나자",
                    "나만의 색 찾는 중",
                    "음악이 좋아",
                    "좋은 노래 같이 들어요",
                    "밤 산책 중",
                    "체리처럼 달콤한 하루",
                    "책과 음악 사이",
                    "매일 한 걸음씩",
                  ][id]
                }
              </Label>
            </View>
            <Label bold size={18}>
              메시지 미리보기
            </Label>
            <View
              style={{
                padding: 17,
                borderRadius: 17,
                backgroundColor: c.card,
                gap: 8,
              }}
            >
              <Label bold>{a.name}</Label>
              <Label>{d.name} 안녕 🫶</Label>
              <Label>{a.last}</Label>
            </View>
            <Label muted>
              사진과 음성 메시지를 받고 답장을 보낼 수 있어요. 아티스트의
              메시지는 구독자에게 함께 발송돼요.
            </Label>
            <Label muted size={13}>
              무료 체험 · 결제 없이 이용하며 새로고침하면 초기화돼요.
            </Label>
            <Button
              label={
                inChat
                  ? "대화 계속하기"
                  : subscribed
                    ? "채팅방 열기"
                    : "무료 구독하기"
              }
              press={() => {
                close();
                if (inChat) return;
                if (!subscribed) d.promote(id);
                d.open(id);
              }}
            />
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}
