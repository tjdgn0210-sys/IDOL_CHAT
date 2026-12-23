import { PhotoMessage, albums } from "../../src/components/Photos";
import { useState, useRef, useEffect } from "react";
import { Ionicons } from "@expo/vector-icons";
import {
  View,
  Pressable,
  ScrollView,
  Platform,
  useWindowDimensions,
  Image,
  Text,
} from "react-native";
import {
  Avatar,
  artists,
  useDemo,
  Label,
  Chips,
  Action,
  messages,
  useColors,
  line,
  flex,
} from "../../src/demo";
import { Media, clipsByArtist } from "../../src/components/Media";

export default function Archive() {
  const d = useDemo(),
    c = useColors();
  const [artist, pick] = useState(-1);
  const ids = d.ids.includes(artist) ? [artist] : d.ids;
  const saved = d.saved.filter((key) => ids.includes(Math.floor(key / 3)));
  const [tab, setTab] = useState(0);
  const photos = ids.flatMap((id) =>
    albums(id).map((items) => ({ id, items })),
  );
  const clips = clipsByArtist.filter((clip) => ids.includes(clip.id));
  const videos = clips.filter((clip) => clip.type === "영상");
  const voices = clips.filter((clip) => clip.type === "음성");
  const width = Math.min(useWindowDimensions().width, 540) - 38;
  const size = Math.floor((width - 8) / 3);
  const pageWidth = width + 38;
  const pager = useRef<ScrollView>(null);
  const current = useRef(0);
  function go(n: number) {
    pager.current?.scrollTo({
      x: pageWidth * Math.max(0, Math.min(2, n)),
      animated: true,
    });
  }
  useEffect(() => {
    pager.current?.scrollTo({
      x: current.current * pageWidth,
      animated: false,
    });
    if (Platform.OS !== "web") return;
    // Touch and trackpad scrolling are native. Add mouse dragging for desktop.
    const node = pager.current?.getScrollableNode() as HTMLElement | undefined;
    if (!node) return;
    let origin: number | null = null;
    function down(e: PointerEvent) {
      if (e.pointerType === "mouse" && e.button === 0) origin = e.clientX;
    }
    function move(e: PointerEvent) {
      if (origin === null || Math.abs(e.clientX - origin) < 10) return;
      node?.setPointerCapture(e.pointerId);
    }
    function up(e: PointerEvent) {
      if (origin !== null && Math.abs(e.clientX - origin) > 42)
        go(current.current + (e.clientX < origin ? 1 : -1));
      origin = null;
    }
    function cancel() {
      origin = null;
    }
    const drag = (e: Event) => e.preventDefault();
    node.addEventListener("pointerdown", down);
    node.addEventListener("pointermove", move);
    node.addEventListener("dragstart", drag);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", cancel);
    return () => {
      node.removeEventListener("pointerdown", down);
      node.removeEventListener("pointermove", move);
      node.removeEventListener("dragstart", drag);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", cancel);
    };
  }, [pageWidth]);
  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <View style={{ padding: 19, gap: 14 }}>
        <Label bold size={26}>
          보관함
        </Label>
        <View style={{ gap: 15 }}>
          <View
            style={{
              flexDirection: "row",
              borderBottomWidth: 1,
              borderBottomColor: c.card,
            }}
          >
            {["사진·영상", "음성", "저장한 메시지"].map((name, n) => (
              <Pressable
                key={name}
                accessibilityRole="tab"
                accessibilityState={{ selected: tab === n }}
                onPress={() => go(n)}
                style={{
                  flex: 1,
                  alignItems: "center",
                  paddingVertical: 12,
                  borderBottomWidth: 2,
                  borderBottomColor: tab === n ? c.ink : "transparent",
                }}
              >
                <Label size={14} bold={tab === n} muted={tab !== n}>
                  {name}
                </Label>
              </Pressable>
            ))}
          </View>
          <Chips
            items={["전체", ...d.ids.map((i) => artists[i].name)]}
            value={d.ids.indexOf(artist) + 1}
            choose={(n) => pick(d.ids[n - 1] ?? -1)}
          />
        </View>
      </View>
      <ScrollView
        ref={pager}
        horizontal
        pagingEnabled
        directionalLockEnabled
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={(e) => {
          const n = Math.max(
            0,
            Math.min(2, Math.round(e.nativeEvent.contentOffset.x / pageWidth)),
          );
          current.current = n;
          setTab(n);
        }}
      >
        {[
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 4 }}>
            {videos.map((clip) => (
              <Media key={clip.id} clip={clip}>
                <View
                  style={{
                    width: size,
                    height: size,
                    overflow: "hidden",
                    borderRadius: 6,
                  }}
                >
                  <Image
                    source={
                      clip.id === 0
                        ? require("../../src/frames/1.jpg")
                        : require("../../src/frames/2.jpg")
                    }
                    style={{ width: size, height: (size * 16) / 9 }}
                  />
                  <View
                    style={{
                      position: "absolute",
                      right: 6,
                      bottom: 6,
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 3,
                      backgroundColor: "#0009",
                      borderRadius: 6,
                      paddingHorizontal: 6,
                      paddingVertical: 3,
                    }}
                  >
                    <Ionicons name="play" color="white" size={10} />
                    <Text style={{ color: "white", fontSize: 12 }}>
                      0:{String(clip.seconds).padStart(2, "0")}
                    </Text>
                  </View>
                </View>
              </Media>
            ))}
            {photos.map(({ id, items }) => (
              <View
                key={id + "-" + items[0]}
                style={{ overflow: "hidden", borderRadius: 6 }}
              >
                <PhotoMessage id={id} items={items} thumbnail={size} />
                {items.length > 1 && (
                  <View
                    pointerEvents="none"
                    style={{
                      position: "absolute",
                      right: 6,
                      top: 6,
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 4,
                      backgroundColor: "#0009",
                      paddingHorizontal: 6,
                      paddingVertical: 3,
                      borderRadius: 6,
                    }}
                  >
                    <Ionicons name="copy-outline" color="white" size={13} />
                    <Text style={{ color: "white", fontSize: 12 }}>
                      {items.length}
                    </Text>
                  </View>
                )}
              </View>
            ))}
            {!photos.length && !videos.length && (
              <Label muted>받은 사진과 영상이 없어요.</Label>
            )}
          </View>,
          <View style={{ gap: 16 }}>
            {voices.map((clip) => (
              <Media key={clip.id} clip={clip}>
                <View style={{ ...line, paddingVertical: 8 }}>
                  <Avatar id={clip.id} size={46} />
                  <View style={{ ...flex, gap: 4 }}>
                    <Label bold>{artists[clip.id].name}</Label>
                    <Label muted size={13}>
                      {artists[clip.id].time} · 0:
                      {String(clip.seconds).padStart(2, "0")}
                    </Label>
                  </View>
                  <Ionicons name="play-circle" size={34} color={c.accent} />
                </View>
              </Media>
            ))}
            {!voices.length && <Label muted>받은 음성 메시지가 없어요.</Label>}
          </View>,
          <View style={{ gap: 6 }}>
            {!saved.length && (
              <Label muted size={14}>
                말풍선을 두 번 누르거나 길게 눌러 저장해 보세요.
              </Label>
            )}
            {saved.map((key) => {
              const i = Math.floor(key / 3);
              return (
                <View
                  key={key}
                  style={{
                    ...line,
                    paddingVertical: 10,
                    borderBottomWidth: 1,
                    borderColor: c.card,
                  }}
                >
                  <Pressable
                    style={{ ...line, ...flex }}
                    onPress={() => d.open(i)}
                  >
                    <Avatar id={i} size={40} />
                    <View style={{ ...flex, gap: 4 }}>
                      <Label bold size={14}>
                        {artists[i].name}
                      </Label>
                      <Label>{messages(i, d.roomName(i))[key % 3]}</Label>
                    </View>
                  </Pressable>
                  <Action
                    label="저장 해제"
                    icon="heart"
                    active
                    press={() => d.toggle("saved", key)}
                  />
                </View>
              );
            })}
          </View>,
        ].map((body, n) => (
          <ScrollView
            key={n}
            style={{ width: pageWidth, flexGrow: 0, flexShrink: 0 }}
            contentContainerStyle={{ paddingHorizontal: 19, paddingBottom: 40 }}
          >
            {body}
          </ScrollView>
        ))}
      </ScrollView>
    </View>
  );
}
