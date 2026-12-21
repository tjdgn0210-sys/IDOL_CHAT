import { View, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Label, row, useColors, useDemo } from "../demo";
export default function Bubble({
  body,
  time = "",
  saveId,
}: {
  body: string;
  time?: string;
  saveId?: number;
}) {
  const d = useDemo(),
    c = useColors(),
    mine = saveId === undefined,
    liked = !mine && d.saved.includes(saveId);
  function save() {
    if (saveId !== undefined) d.toggle("saved", saveId);
  }
  return (
    <View
      style={{
        ...row,
        flexDirection: mine ? "row-reverse" : "row",
        alignItems: "flex-end",
        gap: 5,
        marginLeft: mine ? 0 : 42,
      }}
    >
      <Pressable
        disabled={mine}
        onLongPress={save}
        style={{
          backgroundColor: mine ? c.soft : c.bg,
          borderRadius: 19,
          borderTopLeftRadius: mine ? 19 : 4,
          borderTopRightRadius: mine ? 4 : 19,
          paddingHorizontal: 14,
          paddingVertical: 11,
          maxWidth: "70%",
        }}
      >
        <Label size={d.large ? 20 : 16}>{body}</Label>
      </Pressable>
      {!mine && (
        <Pressable
          accessibilityLabel={liked ? "저장 해제" : "메시지 저장"}
          hitSlop={7}
          onPress={save}
        >
          <Ionicons
            size={19}
            color={liked ? c.accent : c.sub}
            name={liked ? "heart" : "heart-outline"}
          />
        </Pressable>
      )}
      {!!time && (
        <Label muted size={10}>
          {time}
        </Label>
      )}
    </View>
  );
}
