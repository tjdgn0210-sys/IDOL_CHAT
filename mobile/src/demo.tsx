import React, { createContext, useContext, useState } from "react";
import {
  View,
  Text,
  Image,
  Pressable,
  TextInput,
  ScrollView,
} from "react-native";
import { Ionicons as Icon } from "@expo/vector-icons";
import { router } from "expo-router";
export const pink = "#fa467e",
  ink = "#201f27",
  gray = "#82838e";
export const row = { flexDirection: "row", alignItems: "center" } as const;
export const title = { fontSize: 18, fontWeight: "700", color: ink } as const;
export const artists = [
  "유나",
  "시우",
  "리나",
  "준",
  "하린",
  "이안",
  "로아",
  "도윤",
  "채이",
].map((name, id) => ({
  name,
  id,
  cover: id,
  status: [
    "오늘도 행복하자 🐰",
    "무대에서 만나자",
    "나만의 색 찾는 중",
    "음악이 좋아",
    "좋은 노래 같이 들어요",
    "밤 산책 중",
    "체리처럼 달콤한 하루",
    "책과 음악 사이",
    "매일 한 걸음씩",
  ][id],
  group: [
    "LUMI",
    "NOVA",
    "LUMI",
    "NOVA",
    "MELLOW",
    "NOVA",
    "MELLOW",
    "NOVA",
    "LUMI",
  ][id],
  last: [
    "오늘도 내 꿈 꿔 🤍",
    "방금 연습 끝났다아 ㅎㅎ",
    "이 머리색 어때? 👀",
    "내일 무대도 기대해 줘!",
    "같이 들을래? 🎧",
    "산책 나왔어 🌙",
    "반가워 🍒",
    "안녕! 잘 부탁해",
    "우리 자주 보자 🫶",
  ][id],
  time: [
    "오후 10:24",
    "오후 9:48",
    "오후 8:12",
    "오후 6:30",
    "오후 3:16",
    "오전 11:02",
    "오전 10:00",
    "오전 9:00",
    "오전 8:00",
  ][id],
  days: [128, 52, 97, 30, 18, 7, 1, 1, 1][id],
}));
export function Avatar({
  id,
  size = 56,
  square = false,
}: {
  id: number;
  size?: number;
  square?: boolean;
}) {
  const unit = size + 2;
  return (
    <View
      style={{
        overflow: "hidden",
        width: size,
        height: size,
        borderRadius: square ? 18 : size / 2,
      }}
    >
      <Image
        source={require("./artists.png")}
        style={{
          width: unit * 3,
          height: unit * 3,
          left: -unit * (id % 3) - 1,
          top: -unit * Math.floor(id / 3) - 1,
        }}
      />
    </View>
  );
}
function useStateModel() {
  const [selected, profile] = useState(-1);
  const [dark, setDark] = useState(false),
    [large, setLarge] = useState(false),
    [preview, setPreview] = useState(true);
  const [pins, setPins] = useState<number[]>([]),
    [mutes, setMutes] = useState<number[]>([]),
    [saved, setSaved] = useState<number[]>([]);
  function toggle(key: "pins" | "mutes" | "saved", id: number) {
    ({ pins: setPins, mutes: setMutes, saved: setSaved })[key]((old) =>
      old.includes(id) ? old.filter((n) => n !== id) : [id, ...old],
    );
  }
  const [ids, setIds] = useState([0, 1, 2, 3, 4, 5]);
  const [counts, setCounts] = useState([3, 2, 0, 1, 0, 0]);
  const [name, setName] = useState("별이");
  const [replies, setReplies] = useState<
    Record<number, { body: string; time: string }[]>
  >({});
  function open(id: number) {
    setCounts((old) => old.map((n, i) => (i === id ? 0 : n)));
    router.push(("/chat/" + id) as any);
  }
  function promote(id: number) {
    setIds((old) => [id, ...old.filter((i) => i !== id)]);
  }
  function send(id: number, body: string) {
    const time = new Date().toLocaleTimeString("ko-KR", {
      hour: "numeric",
      minute: "2-digit",
    });
    setReplies((old) => ({
      ...old,
      [id]: [...(old[id] || []), { body, time }],
    }));
    promote(id);
  }
  type Settings = { alias?: string; wallpaper?: number | string };
  const [rooms, changeRooms] = useState<Record<number, Settings>>({});
  function configure(id: number, patch: Settings) {
    changeRooms((old) => ({ ...old, [id]: { ...old[id], ...patch } }));
  }
  function roomName(id: number) {
    return rooms[id]?.alias || name;
  }
  return {
    rooms,
    configure,
    roomName,
    selected,
    profile,
    dark,
    setDark,
    large,
    setLarge,
    preview,
    setPreview,
    pins,
    mutes,
    saved,
    toggle,
    ids,
    setIds,
    counts,
    name,
    setName,
    replies,
    send,
    open,
    promote,
  };
}
const Context = createContext<ReturnType<typeof useStateModel>>(null!);
export function Provider({ children }: React.PropsWithChildren) {
  return (
    <Context.Provider value={useStateModel()}>{children}</Context.Provider>
  );
}
export const useDemo = () => useContext(Context);
export const useColors = () =>
  useDemo().dark
    ? {
        bg: "#191920",
        card: "#292933",
        ink: "#fff",
        sub: "#bcbac9",
        soft: "#442738",
        accent: "#ff88ae",
        room: "#111118",
      }
    : {
        bg: "#fff",
        card: "#f5f5f8",
        ink,
        sub: "#737382",
        soft: "#ffedf3",
        accent: "#d62b65",
        room: "#f5f1f7",
      };
export const flex = { flex: 1 };
export const line = { ...row, gap: 12 };
export function Label({
  children,
  size = 15,
  bold = false,
  muted = false,
  tint = false,
  one = false,
}: React.PropsWithChildren<{
  size?: number;
  bold?: boolean;
  muted?: boolean;
  tint?: boolean;
  one?: boolean;
}>) {
  const c = useColors();
  return (
    <Text
      numberOfLines={one ? 1 : undefined}
      style={{
        fontSize: size,
        fontWeight: bold ? "700" : "400",
        color: tint ? c.accent : muted ? c.sub : c.ink,
      }}
    >
      {children}
    </Text>
  );
}
export function Action({
  icon,
  label,
  press,
  active = false,
}: {
  icon: React.ComponentProps<typeof Icon>["name"];
  label: string;
  press: () => void;
  active?: boolean;
}) {
  const c = useColors();
  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole="button"
      hitSlop={7}
      onPress={press}
      style={{ padding: 3 }}
    >
      <Icon name={icon} size={23} color={active ? c.accent : c.ink} />
    </Pressable>
  );
}
export function Back() {
  return (
    <Action
      icon="chevron-back"
      label="뒤로"
      press={() => (router.canGoBack() ? router.back() : router.replace("/"))}
    />
  );
}
export function Page({
  label,
  action,
  children,
  back,
}: React.PropsWithChildren<{
  label: string;
  action?: React.ReactNode;
  back?: boolean;
}>) {
  const c = useColors();
  return (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{ padding: 19, gap: 19, paddingBottom: 38 }}
      style={{ backgroundColor: c.bg }}
    >
      <View style={line}>
        {back && <Back />}
        <View style={flex}>
          <Label bold size={26}>
            {label}
          </Label>
        </View>
        {action}
      </View>
      {children}
    </ScrollView>
  );
}
export function Field(props: React.ComponentProps<typeof TextInput>) {
  const c = useColors();
  return (
    <TextInput
      placeholderTextColor={c.sub}
      style={{
        backgroundColor: c.card,
        color: c.ink,
        borderRadius: 15,
        paddingHorizontal: 16,
        height: 48,
        fontSize: 16,
      }}
      {...props}
    />
  );
}
export function Button({
  label,
  press,
  light = false,
}: {
  label: string;
  press: () => void;
  light?: boolean;
}) {
  const c = useColors();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={press}
      style={({ pressed }) => ({
        opacity: pressed ? 0.65 : 1,
        backgroundColor: light ? c.soft : "#e33270",
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 24,
        alignItems: "center",
      })}
    >
      {light ? (
        <Label bold tint size={14}>
          {label}
        </Label>
      ) : (
        <Text style={{ fontWeight: "700", color: "white", fontSize: 15 }}>
          {label}
        </Text>
      )}
    </Pressable>
  );
}
export function Chips({
  items,
  value,
  choose,
}: {
  items: string[];
  value: number;
  choose: (i: number) => void;
}) {
  const c = useColors();
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ gap: 7 }}
    >
      {items.map((x, i) => (
        <Pressable
          key={x}
          onPress={() => choose(i)}
          style={{
            paddingHorizontal: 14,
            paddingVertical: 9,
            borderRadius: 22,
            backgroundColor: i === value ? c.ink : c.card,
          }}
        >
          <Text
            style={{ color: i === value ? c.bg : c.sub, fontWeight: "600" }}
          >
            {x}
          </Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

export function messages(id: number, name: string) {
  return [
    name + " 안녕 🫶",
    [
      "오늘 찍은 사진 보여줄까?",
      "날씨 너무 좋지 ☀️",
      "나 오늘 변신했다 ㅎㅎ",
      "녹음실 왔어!",
      "요즘 이 노래에 빠졌어",
      "밤공기 좋다",
    ][id] || "첫 메시지야!",
    artists[id].last,
  ];
}
