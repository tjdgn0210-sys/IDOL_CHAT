import { useState } from "react";
import { View, Modal, Pressable } from "react-native";
import Player from "./Player";
import { Ionicons } from "@expo/vector-icons";
import { artists, Label, line, useColors } from "../demo";
export const clipsByArtist = [
  { id: 0, type: "영상", seconds: 7, source: require("../yuna.mp4") },
  { id: 1, type: "영상", seconds: 8, source: require("../siu.mp4") },
  { id: 0, type: "음성", seconds: 4, source: require("../hello.mp3") },
] as const;
export type Clip = (typeof clipsByArtist)[number];
export function Media({
  clip,
  children,
}: {
  clip: Clip;
  children?: React.ReactNode;
}) {
  const { id, type, seconds } = clip;
  const [visible, set] = useState(false),
    c = useColors();
  const audio = type === "음성";
  return (
    <>
      <Pressable
        accessibilityLabel={artists[id].name + " " + type + " 재생"}
        onPress={() => set(true)}
      >
        {children ?? (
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
              {(audio ? "" : "영상  ") + "0:0" + seconds}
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
          <Player clip={clip} close={() => set(false)} />
        </Modal>
      )}
    </>
  );
}
