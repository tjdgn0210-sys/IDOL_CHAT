import { useRef } from "react";
import { Text, View, Pressable } from "react-native";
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
  const lastTap = useRef(0);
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
        accessibilityHint={
          mine ? undefined : "두 번 누르거나 길게 눌러 보관함 저장 또는 해제"
        }
        accessibilityState={{ selected: liked }}
        onLongPress={() => {
          lastTap.current = 0;
          save();
        }}
        onPress={() => {
          const now = Date.now();
          if (now - lastTap.current < 320) {
            lastTap.current = 0;
            save();
          } else lastTap.current = now;
        }}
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
        <Text
          selectable={false}
          style={{
            userSelect: "none",
            color: c.ink,
            fontSize: d.large ? 20 : 16,
          }}
        >
          {body}
        </Text>
      </Pressable>
      {liked && (
        <Pressable accessibilityLabel={"저장 해제"} hitSlop={7} onPress={save}>
          <Ionicons size={13} color={c.accent} name={"heart"} />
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
