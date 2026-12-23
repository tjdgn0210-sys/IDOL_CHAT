import type { Clip } from "./Media";
import { useState, useRef, useEffect } from "react";
import {
  Platform,
  Pressable,
  View,
  Text,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Video, ResizeMode } from "expo-av";
import { Avatar, artists, row } from "../demo";
const white = { color: "#fff" };
const center = { alignItems: "center", justifyContent: "center" } as const;
function clock(ms: number) {
  const s = Math.round(ms / 1000);
  return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
}
function Icon({
  name,
  label,
  press,
  size = 28,
}: {
  name: keyof typeof Ionicons.glyphMap;
  label: string;
  press: () => void;
  size?: number;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      style={{ ...center, width: 48, height: 48 }}
      onPress={press}
    >
      <Ionicons name={name} size={size} color="white" />
    </Pressable>
  );
}
export default function Player({
  clip,
  close,
}: {
  clip: Clip;
  close: () => void;
}) {
  const id = clip.id,
    audio = clip.type === "음성";
  const ref = useRef<Video>(null);
  const [playing, play] = useState(true),
    [muted, mute] = useState(false),
    [visible, show] = useState(true),
    [pos, position] = useState(0),
    [total, duration] = useState(clip.seconds * 1000),
    [bar, width] = useState(1),
    [error, fail] = useState(false);
  const artist = artists[id],
    insets = useSafeAreaInsets(),
    screen = useWindowDimensions(),
    size = Math.min(168, screen.width * 0.36, screen.height * 0.3);
  const controls = visible || !playing || audio;
  useEffect(() => {
    if (!audio && playing && visible) {
      const t = setTimeout(() => show(false), 2400);
      return () => clearTimeout(t);
    }
  }, [playing, visible, audio]);
  function toggle() {
    if (!playing && pos >= total - 60) ref.current?.replayAsync();
    play(!playing);
    show(true);
  }
  function seek(to: number) {
    ref.current?.setPositionAsync(Math.min(total, Math.max(0, to)));
  }
  function download() {
    const el = document.querySelector<HTMLVideoElement>(
      "#message-player video,video#message-player",
    );
    if (!el?.src) return;
    const a = document.createElement("a");
    a.href = el.src;
    a.download = artist.name + (audio ? ".mp3" : ".mp4");
    a.click();
  }
  const symbol = playing ? "pause" : "play-outline";
  return (
    <View style={{ flex: 1, backgroundColor: "#080808", alignItems: "center" }}>
      <View
        style={{
          flex: 1,
          width: "100%",
          maxWidth:
            Platform.OS === "web"
              ? Math.min(540, screen.height * 0.72)
              : undefined,
          backgroundColor: audio ? "#484749" : "black",
          ...center,
        }}
      >
        <View
          nativeID="message-player"
          pointerEvents="none"
          style={
            audio
              ? { position: "absolute", width: 1, height: 1, opacity: 0 }
              : StyleSheet.absoluteFill
          }
        >
          <Video
            ref={ref}
            source={clip.source}
            shouldPlay={playing}
            isMuted={muted}
            resizeMode={ResizeMode.COVER}
            videoStyle={{ width: "100%", height: "100%" }}
            style={{ width: "100%", height: "100%" }}
            progressUpdateIntervalMillis={120}
            onError={() => {
              fail(true);
              play(false);
            }}
            onPlaybackStatusUpdate={(s) => {
              if (!s.isLoaded) return;
              if (s.durationMillis) duration(s.durationMillis);
              position(
                s.didJustFinish
                  ? (s.durationMillis ?? total)
                  : s.positionMillis,
              );
              if (s.didJustFinish) play(false);
            }}
          />
        </View>
        {!audio && (
          <Pressable
            accessibilityLabel="재생 도구"
            style={StyleSheet.absoluteFill}
            onPress={() => show(!controls)}
          />
        )}
        {controls && (
          <>
            <View
              style={{
                ...row,
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                paddingHorizontal: 10,
                paddingTop: insets.top + 8,
                paddingBottom: 6,
                backgroundColor: "#0003",
              }}
            >
              <Icon name="chevron-back" label="닫기" press={close} />
              <View style={{ flex: 1 }} />
              {!audio && (
                <Icon
                  name={muted ? "volume-mute-outline" : "volume-high-outline"}
                  label={muted ? "소리 켜기" : "소리 끄기"}
                  press={() => mute(!muted)}
                  size={23}
                />
              )}
              {Platform.OS === "web" && (
                <Icon
                  name="download-outline"
                  label="다운로드"
                  press={download}
                />
              )}
            </View>
            {audio ? (
              <View style={{ ...center, gap: 12 }}>
                <Pressable
                  accessibilityLabel={playing ? "일시정지" : "재생"}
                  onPress={toggle}
                  style={center}
                >
                  <Avatar id={id} size={size} />
                  <View
                    style={{
                      ...StyleSheet.absoluteFillObject,
                      ...center,
                      backgroundColor: "#0003",
                      borderRadius: size / 2,
                    }}
                  >
                    <Ionicons name={symbol} size={32} color="white" />
                  </View>
                </Pressable>
                <Text style={{ ...white, fontSize: 21, fontWeight: "700" }}>
                  {artist.name}
                </Text>
                <Text style={{ color: "#ddd", fontSize: 14 }}>
                  음성 · {clock(total)}
                </Text>
              </View>
            ) : (
              <View style={{ ...row, gap: 30 }}>
                {playing && (
                  <Icon
                    name="play-back"
                    label="10초 뒤로"
                    press={() => seek(pos - 10000)}
                  />
                )}
                <Pressable
                  accessibilityLabel={playing ? "일시정지" : "재생"}
                  onPress={toggle}
                  style={{
                    ...center,
                    width: 64,
                    height: 64,
                    borderRadius: 32,
                    backgroundColor: "#0006",
                  }}
                >
                  <Ionicons name={symbol} color="white" size={35} />
                </Pressable>
                {playing && (
                  <Icon
                    name="play-forward"
                    label="10초 앞으로"
                    press={() => seek(pos + 10000)}
                  />
                )}
              </View>
            )}
            <View
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                backgroundColor: "#09090abd",
                paddingHorizontal: 18,
                paddingTop: 6,
                paddingBottom: insets.bottom + 18,
                borderTopLeftRadius: audio ? 18 : 0,
                borderTopRightRadius: audio ? 18 : 0,
              }}
            >
              {error && <Text style={white}>미디어를 재생할 수 없어요.</Text>}
              <Pressable
                accessibilityLabel="재생 위치"
                onLayout={(e) => width(e.nativeEvent.layout.width)}
                onPress={(e) => seek((total * e.nativeEvent.locationX) / bar)}
                style={{ height: 28, justifyContent: "center" }}
              >
                <View
                  pointerEvents="none"
                  style={{
                    height: 5,
                    backgroundColor: "#ffffff55",
                    borderRadius: 4,
                  }}
                >
                  <View
                    style={{
                      height: 5,
                      borderRadius: 4,
                      width: (Math.min(1, pos / total) * 100 +
                        "%") as `${number}%`,
                      backgroundColor: "white",
                    }}
                  />
                </View>
              </Pressable>
              <View
                style={{
                  ...row,
                  justifyContent: "space-between",
                  marginBottom: 14,
                }}
              >
                <Text style={{ color: "#ccc", fontSize: 12 }}>
                  {clock(pos)}
                </Text>
                <Text style={{ color: "#ccc", fontSize: 12 }}>
                  −{clock(Math.max(0, total - pos))}
                </Text>
              </View>
              <View style={{ ...row, gap: 10 }}>
                <Avatar id={id} size={36} />
                <View style={{ flex: 1, gap: 3 }}>
                  <Text style={{ ...white, fontWeight: "700" }}>
                    {artist.name}
                  </Text>
                  <Text style={{ color: "#bbb", fontSize: 12 }}>
                    오늘 {artist.time}
                  </Text>
                </View>
                <Text style={white}>1 / 1</Text>
              </View>
            </View>
          </>
        )}
      </View>
    </View>
  );
}
