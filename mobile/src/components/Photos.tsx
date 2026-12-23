import { useState, useRef } from "react";
import {
  View,
  Pressable,
  Image,
  Modal,
  ScrollView,
  Text,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Portrait } from "../groups";
import { artists } from "../demo";

const frames = [
  require("../frames/1.jpg"),
  require("../frames/2.jpg"),
  require("../frames/3.jpg"),
  require("../frames/4.jpg"),
  require("../frames/5.jpg"),
  require("../frames/6.jpg"),
];
// A message contains one or more photos in send order.
type Shot = number | "profile" | "sunset";
export function albums(id: number): Shot[][] {
  if (id === 0) return [["profile"], [2, "sunset", 0]];
  if (id === 1) return [["profile"], [3, 1]];
  return [[id === 2 ? 4 : id === 3 ? 5 : "profile"]];
}
function ShotView({
  shot,
  id,
  w,
  h,
  full = false,
}: {
  shot: Shot;
  id: number;
  w: number;
  h: number;
  full?: boolean;
}) {
  // Keep faces visible when a portrait is shown in a short tile.
  if (typeof shot === "number" && !full && h / w < 1.4) {
    const scaledHeight = (w * 16) / 9;
    return (
      <View style={{ width: w, height: h, overflow: "hidden" }}>
        <Image
          source={frames[shot]}
          style={{
            width: w,
            height: scaledHeight,
            top: shot === 4 ? -(scaledHeight - h) * 0.25 : 0,
          }}
        />
      </View>
    );
  }
  if (typeof shot === "number")
    return (
      <Image
        source={frames[shot]}
        style={{ width: w, height: h }}
        resizeMode={full ? "contain" : "cover"}
      />
    );
  const size = full ? Math.min(w, h) : Math.max(w, h);
  return (
    <View
      style={{
        width: w,
        height: h,
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {shot === "profile" ? (
        <Portrait id={id} size={size} square sharp />
      ) : (
        <View style={{ width: size, height: size, overflow: "hidden" }}>
          <Image
            source={require("../covers.png")}
            style={{ width: size * 3, height: size * 3 }}
          />
        </View>
      )}
    </View>
  );
}
export function PhotoMessage({
  id,
  items,
  thumbnail,
  start = 0,
}: {
  id: number;
  items: Shot[];
  thumbnail?: number;
  start?: number;
}) {
  const [open, setOpen] = useState(false),
    [index, setIndex] = useState(start);
  const pager = useRef<ScrollView>(null);
  const { width, height } = useWindowDimensions();
  const w = Math.min(238, width - 96),
    half = (w - 3) / 2;
  const single = items.length === 1;
  function tile(i: number, x: number, y: number) {
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={
          artists[id].name + " 사진 " + (i + 1) + " / " + items.length
        }
        onPress={() => {
          setIndex(i);
          setOpen(true);
        }}
      >
        <ShotView shot={items[i]} id={id} w={x} h={y} />
      </Pressable>
    );
  }
  function go(next: number) {
    pager.current?.scrollTo({ x: width * next, animated: true });
  }
  return (
    <>
      {thumbnail ? (
        tile(start, thumbnail, thumbnail)
      ) : single ? (
        tile(0, Math.min(w, 164), Math.min(w, 164))
      ) : (
        <View style={{ flexDirection: "row", gap: 3 }}>
          {items.length === 2 ? (
            <>
              {tile(0, half, w * 0.7)}
              {tile(1, half, w * 0.7)}
            </>
          ) : (
            <>
              {tile(0, w * 0.51, w * 0.84)}
              <View style={{ gap: 3 }}>
                {tile(1, w * 0.49 - 3, (w * 0.84 - 3) / 2)}
                {tile(2, w * 0.49 - 3, (w * 0.84 - 3) / 2)}
              </View>
            </>
          )}
        </View>
      )}
      {open && (
        <Modal
          visible
          animationType="fade"
          onRequestClose={() => setOpen(false)}
        >
          <View
            style={{
              flex: 1,
              backgroundColor: "#101014",
              justifyContent: "center",
              paddingVertical: 24,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                paddingHorizontal: 18,
                height: 54,
              }}
            >
              <Text style={{ color: "white", fontSize: 16, fontWeight: "600" }}>
                {artists[id].name}
              </Text>
              <Pressable
                accessibilityLabel="사진 닫기"
                onPress={() => setOpen(false)}
                hitSlop={10}
              >
                <Ionicons name="close" size={28} color="white" />
              </Pressable>
            </View>
            <ScrollView
              horizontal
              ref={pager}
              pagingEnabled
              key={width}
              showsHorizontalScrollIndicator={false}
              onContentSizeChange={() =>
                pager.current?.scrollTo({ x: index * width, animated: false })
              }
              scrollEventThrottle={32}
              onScroll={(e) =>
                setIndex(
                  Math.min(
                    items.length - 1,
                    Math.max(
                      0,
                      Math.round(e.nativeEvent.contentOffset.x / width),
                    ),
                  ),
                )
              }
            >
              {items.map((shot, i) => (
                <ShotView
                  key={i}
                  id={id}
                  shot={shot}
                  w={width}
                  h={height - 160}
                  full
                />
              ))}
            </ScrollView>
            <View
              style={{
                height: 58,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: 24,
              }}
            >
              {[-1, 0, 1].map((n) =>
                n === 0 ? (
                  <Text key={n} style={{ color: "white" }}>
                    {index + 1} / {items.length}
                  </Text>
                ) : (
                  <Pressable
                    key={n}
                    hitSlop={12}
                    accessibilityLabel={n < 0 ? "이전 사진" : "다음 사진"}
                    disabled={index + n < 0 || index + n >= items.length}
                    onPress={() => go(index + n)}
                    style={{
                      opacity:
                        index + n < 0 || index + n >= items.length ? 0 : 1,
                    }}
                  >
                    <Ionicons
                      name={n < 0 ? "chevron-back" : "chevron-forward"}
                      size={25}
                      color="white"
                    />
                  </Pressable>
                ),
              )}
            </View>
          </View>
        </Modal>
      )}
    </>
  );
}
