import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Image, Pressable, Text, View, StyleSheet } from "react-native";
import { artists, Avatar, useDemo } from "../demo";
import { groupFor, Portrait } from "../groups";

// Explicit demo selection only. Never enumerate private chat attachments here.
export const spotlights = [
  {
    id: 0,
    poster: require("../frames/1.jpg"),
    video: require("../teasers/yuna.mp4"),
    caption: "오늘도 내 꿈 꿔 🤍",
    title: "채팅 미리보기",
  },
  {
    id: 2,
    poster: require("../frames/5.jpg"),
    video: null,
    caption: "해 질 때 강가가 제일 좋아 ☀️",
    title: "오늘의 한 컷",
  },
  {
    id: 1,
    poster: require("../frames/2.jpg"),
    video: require("../teasers/siu.mp4"),
    caption: "방금 연습 끝났다아 ㅎㅎ",
    title: "채팅 미리보기",
  },
  {
    id: 6,
    poster: null,
    video: null,
    caption: "반가워 🍒 멜로우의 로아야!",
    title: "첫인사",
  },
  {
    id: 3,
    poster: require("../frames/6.jpg"),
    video: null,
    caption: "무대 위에서 만난 순간",
    title: "무대 사진",
  },
  {
    id: 0,
    poster: require("../frames/3.jpg"),
    video: null,
    caption: "오늘 연습복은 보라색 💜",
    title: "연습실 사진",
  },
  {
    id: 1,
    poster: require("../frames/4.jpg"),
    video: null,
    caption: "리허설 시작하기 직전",
    title: "연습실 사진",
  },
];
export type SpotlightItem = (typeof spotlights)[number];
export function poster(item: SpotlightItem, w: number, h: number) {
  if (item.poster)
    return (
      <Image
        source={item.poster}
        style={{ width: w, height: h }}
        resizeMode="cover"
      />
    );
  return (
    <View
      style={{
        width: w,
        height: h,
        backgroundColor: "#43343d",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      <Portrait id={item.id} size={w} square sharp />
    </View>
  );
}
export function details(item: SpotlightItem) {
  const team = groupFor(item.id);
  return {
    team,
    feature: item,
    title: item.title,
    source: item.video,
    pose: false,
  };
}
export function Spotlight({ item }: { item: SpotlightItem }) {
  const d = useDemo(),
    a = artists[item.id],
    sub = d.ids.includes(a.id),
    liked = d.favorites.includes(a.id);
  return (
    <View style={{ gap: 13 }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
        <Pressable
          accessibilityLabel={a.name + " 프로필"}
          onPress={() => d.profile(a.id)}
          style={{ flexDirection: "row", gap: 10, alignItems: "center" }}
        >
          <View
            style={{ borderWidth: 1.5, borderColor: "white", borderRadius: 30 }}
          >
            <Avatar id={a.id} size={42} />
          </View>
          <View style={{ gap: 3 }}>
            <Text style={{ fontSize: 19, fontWeight: "800", color: "white" }}>
              {a.name}
            </Text>
            <Text style={{ fontSize: 12, color: "#eee" }}>{a.group}</Text>
          </View>
        </Pressable>
        <Pressable
          accessibilityLabel={a.name + (liked ? " 관심 해제" : " 관심 저장")}
          onPress={() => d.toggle("favorites", a.id)}
          hitSlop={9}
        >
          <Ionicons
            name={liked ? "heart" : "heart-outline"}
            size={23}
            color={liked ? "#ff628c" : "white"}
          />
        </Pressable>
      </View>
      <Text style={{ fontSize: 17, fontWeight: "500", color: "white" }}>
        {item.caption}
      </Text>
      <Pressable
        onPress={() =>
          sub
            ? d.open(a.id)
            : router.push({ pathname: "/group", params: { team: a.group } })
        }
        style={{
          flexDirection: "row",
          gap: 8,
          backgroundColor: "white",
          paddingVertical: 13,
          borderRadius: 24,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Ionicons name="chatbubble-ellipses" color="#db265e" size={18} />
        <Text style={{ color: "#201822", fontWeight: "700", fontSize: 14 }}>
          {sub
            ? item.video
              ? "채팅에서 전체 영상 보기"
              : a.name + " 채팅방 열기"
            : a.name + " 구독 알아보기"}
        </Text>
      </Pressable>
    </View>
  );
}
export function Shade({ item }: { item: SpotlightItem }) {
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Image
        source={require("../teasers/shade.png")}
        resizeMode="stretch"
        style={{
          position: "absolute",
          bottom: 0,
          width: "100%",
          height: "51%",
        }}
      />
      <Image
        source={require("../teasers/shade.png")}
        resizeMode="stretch"
        style={{
          position: "absolute",
          top: 0,
          width: "100%",
          height: 120,
          transform: [{ rotate: "180deg" }],
          opacity: 0.7,
        }}
      />
      <View
        style={{
          position: "absolute",
          left: 18,
          bottom: 197,
          backgroundColor: "#20182399",
          borderRadius: 16,
          paddingHorizontal: 11,
          paddingVertical: 6,
          flexDirection: "row",
          gap: 6,
          alignItems: "center",
        }}
      >
        <Ionicons
          name={item.video ? "chatbubbles-outline" : "camera-outline"}
          color="white"
          size={14}
        />
        <Text style={{ fontSize: 12, color: "white", fontWeight: "600" }}>
          {item.title}
          {item.video ? "  ·  3초" : ""}
        </Text>
      </View>
    </View>
  );
}
