import { launchImageLibraryAsync } from "expo-image-picker";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  PanResponder,
  Image,
  Modal,
  Pressable,
  View,
  ScrollView,
  Switch,
  Text,
  KeyboardAvoidingView,
  Platform,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import {
  artists,
  Avatar,
  Action,
  Field,
  Label,
  Button,
  useDemo,
  useColors,
  row,
} from "../demo";

export function Cover({ id }: { id: number }) {
  const [side, set] = useState(0);
  const size = side + 6;
  return (
    <View
      pointerEvents="none"
      onLayout={({ nativeEvent: { layout } }) =>
        set(Math.max(layout.width, layout.height))
      }
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <View style={{ width: side, height: side, flexShrink: 0 }}>
        <Image
          source={require("../covers.png")}
          style={{
            position: "absolute",
            width: size * 3,
            height: size * 3,
            left: -3 - (id % 3) * size,
            top: -3 - Math.floor(id / 3) * size,
          }}
        />
      </View>
    </View>
  );
}
export function ChatProfile({ id, close }: { id: number; close: () => void }) {
  const a = artists[id],
    safe = useSafeAreaInsets();
  const offset = useRef(new Animated.Value(0)).current;
  const { height } = useWindowDimensions();
  const reset = () =>
    Animated.spring(offset, {
      toValue: 0,
      useNativeDriver: true,
      overshootClamping: true,
    }).start();
  const pan = PanResponder.create({
    onMoveShouldSetPanResponder: (_, g) => g.dy > 7 && g.dy > Math.abs(g.dx),
    onPanResponderMove: (_, g) => offset.setValue(Math.max(0, g.dy)),
    onPanResponderTerminate: reset,
    onPanResponderRelease: (_, g) => {
      if (g.dy > Math.min(100, height * 0.15) || (g.dy > 30 && g.vy > 0.7)) {
        Animated.timing(offset, {
          toValue: height,
          duration: 180,
          useNativeDriver: true,
        }).start(({ finished }) => {
          if (finished) close();
        });
      } else reset();
    },
  });
  return (
    <Modal transparent animationType="fade" onRequestClose={close}>
      <View
        style={{ flex: 1, backgroundColor: "#12111bcc", alignItems: "center" }}
      >
        <Animated.View
          {...pan.panHandlers}
          style={{
            ...Platform.select({ web: { touchAction: "none" }, default: {} }),
            transform: [{ translateY: offset }],
            width: "100%",
            maxWidth: 540,
            flex: 1,
            backgroundColor: "#353041",
          }}
        >
          <Cover id={a.cover} />
          <View
            style={{
              flex: 1,
              backgroundColor: "#160b231f",
              paddingTop: safe.top + 16,
              paddingHorizontal: 18,
            }}
          >
            <Pressable
              accessibilityLabel="프로필 닫기"
              onPress={close}
              style={{
                alignSelf: "flex-start",
                padding: 7,
                backgroundColor: "#15101c55",
                borderRadius: 24,
              }}
            >
              <Ionicons color="white" name="close" size={25} />
            </Pressable>
            <View style={{ flex: 1 }} />
            <View
              style={{
                alignItems: "center",
                gap: 9,
                marginBottom: safe.bottom + 72,
              }}
            >
              <View
                style={{
                  padding: 3,
                  borderRadius: 60,
                  backgroundColor: "white",
                }}
              >
                <Avatar id={id} size={100} />
              </View>
              <Text
                style={{
                  fontSize: 24,
                  color: "white",
                  fontWeight: "700",
                  textShadowRadius: 6,
                  textShadowColor: "#161423",
                  textShadowOffset: { width: 0, height: 1 },
                }}
              >
                {a.name}
              </Text>
              <View
                style={{
                  borderRadius: 22,
                  backgroundColor: "#150f2466",
                  paddingVertical: 8,
                  paddingHorizontal: 15,
                }}
              >
                <Text style={{ fontSize: 16, color: "white" }}>{a.status}</Text>
              </View>
            </View>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}
export function palette(dark: boolean, base: string) {
  return [
    base,
    ...(dark
      ? ["#412532", "#203344", "#1c3935", "#3c304c"]
      : ["#ffe1ea", "#d9ecff", "#d9f4ea", "#e9defe"]),
  ];
}
export function Drawer({ id, close }: { id: number; close: () => void }) {
  const d = useDemo(),
    c = useColors(),
    safe = useSafeAreaInsets();
  const [alias, set] = useState(d.rooms[id]?.alias ?? "");
  const wallpaper = d.rooms[id]?.wallpaper ?? 0;
  const [error, setError] = useState("");
  function applyWallpaper(next: number | string) {
    setError("");
    if (
      Platform.OS === "web" &&
      typeof wallpaper === "string" &&
      wallpaper.startsWith("blob:") &&
      wallpaper !== next
    )
      URL.revokeObjectURL(wallpaper);
    d.configure(id, { wallpaper: next });
  }
  async function choosePhoto() {
    setError("");
    try {
      const result = await launchImageLibraryAsync({
        mediaTypes: ["images"],
        quality: 0.9,
      });
      if (result.canceled) return;
      const photo = result.assets[0];
      if (!photo?.uri || photo.type === "video")
        throw new Error("Invalid photo");
      applyWallpaper(photo.uri);
    } catch {
      setError(
        "사진을 열 수 없어요. 사진 접근 권한과 파일 형식을 확인해 주세요.",
      );
    }
  }
  const width = Math.min(useWindowDimensions().width, 540) / 2;
  const slide = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    Animated.timing(slide, {
      toValue: 0,
      duration: 210,
      useNativeDriver: true,
    }).start();
  }, [slide]);
  function save() {
    d.configure(id, { alias: alias.trim() });
    close();
  }
  return (
    <Modal transparent onRequestClose={close}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1, backgroundColor: "#110b202e", alignItems: "center" }}
      >
        <Pressable
          accessibilityLabel="설정 바깥 닫기"
          onPress={close}
          style={{ position: "absolute", inset: 0 }}
        />
        <View
          pointerEvents="box-none"
          style={{
            width: "100%",
            maxWidth: 540,
            alignItems: "flex-end",
            flex: 1,
            overflow: "hidden",
          }}
        >
          <Animated.View
            style={{
              backgroundColor: c.bg,
              width,
              flex: 1,
              transform: [
                {
                  translateX: slide.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, width],
                  }),
                },
              ],
            }}
          >
            <ScrollView
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={{
                paddingHorizontal: 14,
                paddingTop: safe.top + 20,
                paddingBottom: safe.bottom + 20,
                gap: 18,
              }}
            >
              <View style={{ ...row, justifyContent: "space-between" }}>
                <Label size={17} bold>
                  채팅방 설정
                </Label>
                <Action icon="close" label="설정 닫기" press={close} />
              </View>
              <Label muted size={12}>
                {artists[id].name} 채팅방에만 적용돼요
              </Label>
              <View style={{ gap: 9 }}>
                <Label bold>이름 설정</Label>
                <Field
                  accessibilityLabel="이름 설정"
                  maxLength={12}
                  value={alias}
                  placeholder={d.name}
                  onChangeText={set}
                  onSubmitEditing={save}
                />
                <Label muted size={12}>
                  비우면 기본 닉네임을 사용해요.
                </Label>
                <Button label="저장" press={save} />
              </View>
              <View style={{ height: 1, backgroundColor: c.card }} />
              <Label bold>배경화면</Label>
              <View style={{ ...row, flexWrap: "wrap", gap: 7 }}>
                {[...palette(d.dark, c.room), "transparent"].map((color, i) => (
                  <Pressable
                    key={i}
                    accessibilityRole="button"
                    accessibilityState={{ selected: wallpaper === i }}
                    accessibilityLabel={
                      ["기본", "핑크", "하늘", "민트", "보라", "아티스트 배경"][
                        i
                      ]
                    }
                    onPress={() => applyWallpaper(i)}
                    style={{
                      width: "29%",
                      aspectRatio: 1,
                      borderRadius: 12,
                      overflow: "hidden",
                      backgroundColor: color,
                      alignItems: "center",
                      justifyContent: "center",
                      borderWidth: wallpaper === i ? 2 : 1,
                      borderColor: wallpaper === i ? c.accent : "#89879644",
                    }}
                  >
                    {i === 5 && <Cover id={artists[id].cover} />}
                    {wallpaper === i && (
                      <Ionicons
                        name="checkmark-circle"
                        color={i === 5 ? "white" : c.accent}
                        size={20}
                      />
                    )}
                  </Pressable>
                ))}
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="갤러리에서 선택"
                onPress={choosePhoto}
                style={{
                  ...row,
                  gap: 6,
                  justifyContent: "center",
                  paddingVertical: 12,
                  borderRadius: 13,
                  backgroundColor: c.soft,
                }}
              >
                {typeof wallpaper === "string" ? (
                  <Image
                    source={{ uri: wallpaper }}
                    style={{ width: 26, height: 26, borderRadius: 6 }}
                  />
                ) : (
                  <Ionicons name="images-outline" color={c.accent} size={17} />
                )}
                <Label tint bold size={13}>
                  {typeof wallpaper === "string"
                    ? "다른 사진 선택"
                    : "갤러리에서 선택"}
                </Label>
              </Pressable>
              {typeof wallpaper === "string" && (
                <Pressable
                  onPress={() => applyWallpaper(0)}
                  style={{ alignItems: "center", paddingVertical: 4 }}
                >
                  <Label size={13} muted>
                    기본 배경으로 복원
                  </Label>
                </Pressable>
              )}
              {!!error && (
                <Label tint size={12}>
                  {error}
                </Label>
              )}
              <View style={{ height: 1, backgroundColor: c.card }} />
              {(["pins", "mutes"] as const).map((key) => (
                <View
                  key={key}
                  style={{ ...row, justifyContent: "space-between" }}
                >
                  <Label size={14}>
                    {key === "pins" ? "상단 고정" : "알림 받기"}
                  </Label>
                  <Switch
                    accessibilityLabel={
                      key === "pins" ? "상단 고정" : "알림 받기"
                    }
                    value={
                      key === "pins"
                        ? d.pins.includes(id)
                        : !d.mutes.includes(id)
                    }
                    trackColor={{ true: c.accent }}
                    onValueChange={() => d.toggle(key, id)}
                  />
                </View>
              ))}
            </ScrollView>
          </Animated.View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
