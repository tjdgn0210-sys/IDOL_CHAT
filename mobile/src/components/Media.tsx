import { useState } from "react";
import {
  View,
  Modal,
  Pressable,
  useWindowDimensions,
  Text,
} from "react-native";
import { Video, ResizeMode } from "expo-av";
import { Ionicons } from "@expo/vector-icons";
import { Avatar, Label, line, useColors, artists } from "../demo";
export const mediaType = (id: number) =>
  id === 0 ? "음성" : id === 1 ? "영상" : "";
export function Media({
  id,
  photo = false,
  small = false,
}: {
  id: number;
  photo?: boolean;
  small?: boolean;
}) {
  const [visible, set] = useState(false),
    c = useColors(),
    { width, height } = useWindowDimensions();
  const size = Math.min(width - 36, height - 160, 500);
  const audio = mediaType(id) === "음성";
  return (
    <>
      <Pressable
        accessibilityLabel={photo ? "사진 확대" : mediaType(id) + " 재생"}
        onPress={() => set(true)}
      >
        {photo ? (
          <Avatar size={small ? 82 : 178} id={id} square />
        ) : (
          <View
            style={{
              ...line,
              backgroundColor: c.soft,
              borderRadius: 18,
              padding: 14,
            }}
          >
            <Ionicons
              name={audio ? "play-circle" : "videocam"}
              color={c.accent}
              size={26}
            />
            {audio && (
              <View style={{ ...line, gap: 3 }}>
                {[7, 12, 16, 11, 22, 13, 18, 8, 14, 20, 7, 13, 5].map(
                  (h, i) => (
                    <View
                      key={i}
                      style={{
                        backgroundColor: c.accent,
                        width: 3,
                        borderRadius: 2,
                        height: h,
                      }}
                    />
                  ),
                )}
              </View>
            )}
            <Label tint bold>
              {audio ? "0:04" : "영상  0:05"}
            </Label>
          </View>
        )}
      </Pressable>
      {visible && (
        <Modal
          visible
          transparent
          animationType="fade"
          onRequestClose={() => set(false)}
        >
          <View
            style={{
              flex: 1,
              backgroundColor: "#101018f9",
              alignItems: "center",
              justifyContent: "center",
              gap: 22,
            }}
          >
            <Text style={{ color: "white", fontSize: 18 }}>
              {artists[id].name} ·{" "}
              {photo ? "사진" : audio ? "음성 샘플 (합성음)" : "영상 메시지"}
            </Text>
            {photo ? (
              <Avatar id={id} size={size} square />
            ) : (
              <Video
                source={
                  audio ? require("../hello.mp3") : require("../gift.mp4")
                }
                useNativeControls
                shouldPlay
                resizeMode={ResizeMode.CONTAIN}
                style={{ width: size, height: audio ? 100 : (size * 2) / 3 }}
              />
            )}
            <Pressable onPress={() => set(false)} style={{ padding: 16 }}>
              <Text style={{ color: "white", fontSize: 17 }}>닫기</Text>
            </Pressable>
          </View>
        </Modal>
      )}
    </>
  );
}
