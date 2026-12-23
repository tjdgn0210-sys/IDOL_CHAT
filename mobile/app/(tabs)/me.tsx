import { useState } from "react";
import { Switch, View, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import {
  Label,
  Page,
  useDemo,
  useColors,
  line,
  flex,
  Action,
} from "../../src/demo";
import MyProfile from "../../src/components/MyProfile";
function Setting({
  text,
  value,
  set,
}: {
  text: string;
  value: boolean;
  set: (v: boolean) => void;
}) {
  return (
    <View style={{ ...line, justifyContent: "space-between" }}>
      <Label>{text}</Label>
      <Switch
        accessibilityLabel={text}
        value={value}
        trackColor={{ true: "#fa467e" }}
        onValueChange={set}
      />
    </View>
  );
}
export default function Me() {
  const d = useDemo(),
    c = useColors();
  const [expanded, set] = useState(false);
  const rows = [
    {
      icon: "person-add-outline",
      title: "아티스트 구독",
      press: () => router.push("/subscriptions"),
    },
    {
      icon: "heart-outline",
      title: "내 구독 관리",
      press: () => router.push("/subscriptions?view=mine"),
    },
    {
      icon: "bag-outline",
      title: "굿즈샵",
      press: () => router.push("/subscriptions?view=goods"),
    },
    {
      icon: "options-outline",
      title: "화면 및 채팅",
      press: () => set(!expanded),
    },
    {
      icon: "log-in-outline",
      title: "로그인 · 회원가입",
      press: () => router.push("/login"),
    },
  ] as const;
  return (
    <Page
      label="내 정보"
      action={
        <Action
          icon={d.dark ? "sunny-outline" : "moon-outline"}
          label="테마 전환"
          press={() => d.setDark(!d.dark)}
        />
      }
    >
      <MyProfile center />
      <View style={{ height: 1, backgroundColor: c.card }} />
      {rows.map(({ icon, title, press }) => (
        <View key={title} style={{ gap: 12 }}>
          <Pressable
            accessibilityRole="button"
            onPress={press}
            style={{ ...line, paddingVertical: 9 }}
          >
            <Ionicons name={icon} size={22} color={c.ink} />
            <View style={flex}>
              <Label size={16}>{title}</Label>
            </View>
            {icon === "heart-outline" && (
              <Label tint bold>
                {d.ids.length}명
              </Label>
            )}
            <Ionicons
              name={
                icon === "options-outline"
                  ? expanded
                    ? "chevron-up"
                    : "chevron-down"
                  : "chevron-forward"
              }
              size={17}
              color={c.sub}
            />
          </Pressable>
          {icon === "options-outline" && expanded && (
            <View
              style={{
                backgroundColor: c.card,
                padding: 16,
                borderRadius: 16,
                gap: 16,
              }}
            >
              <Setting text="다크 모드" value={d.dark} set={d.setDark} />
              <Setting text="큰 말풍선 글씨" value={d.large} set={d.setLarge} />
              <Setting
                text="메시지 미리보기"
                value={d.preview}
                set={d.setPreview}
              />
            </View>
          )}
        </View>
      ))}
    </Page>
  );
}
