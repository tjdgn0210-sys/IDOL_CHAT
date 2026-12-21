import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { View, Pressable, useWindowDimensions, Text } from "react-native";
import {
  Avatar,
  artists,
  useDemo,
  Label,
  Chips,
  Page,
  Action,
  messages,
  useColors,
  line,
  flex,
} from "../../src/demo";
import { Media, mediaType } from "../../src/components/Media";
const types = ["보관함", "사진", "영상", "음성", "저장한 메시지"] as const;
export default function Archive() {
  const d = useDemo(),
    c = useColors();
  const [type, set] = useState(0),
    [artist, pick] = useState(-1);
  const size = Math.floor(
    (Math.min(useWindowDimensions().width, 540) - 58) / 3,
  );
  const ids = d.ids.filter((i) => artist === i || !d.ids.includes(artist));
  const saved = d.saved.filter((key) => ids.includes(Math.floor(key / 3)));
  const clips = ids.filter((i) => mediaType(i) === types[type]);
  function select(next: number) {
    pick(-1);
    set(next === type ? 0 : next);
  }
  const details = (
    <View style={{ gap: 14 }}>
      <Chips
        items={["모든 아티스트", ...d.ids.map((i) => artists[i].name)]}
        value={d.ids.indexOf(artist) + 1}
        choose={(i) => pick(d.ids[i - 1] ?? -1)}
      />
      {type === 4 && (
        <>
          {!saved.length && (
            <Label muted>
              대화 속 하트를 눌러 간직하고 싶은 말을 모아 보세요.
            </Label>
          )}
          {saved.map((key) => {
            const i = Math.floor(key / 3);
            return (
              <View
                key={key}
                style={{
                  ...line,
                  padding: 17,
                  borderRadius: 18,
                  backgroundColor: c.card,
                }}
              >
                <Pressable
                  onPress={() => d.open(i)}
                  style={{ flex: 1, gap: 7 }}
                >
                  <Label bold tint size={13}>
                    {artists[i].name}
                  </Label>
                  <Label>{messages(i, d.roomName(i))[key % 3]}</Label>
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
        </>
      )}
      {type === 1 && (
        <>
          {!ids.length && <Label muted>받은 사진이 없어요.</Label>}
          <View style={{ ...line, flexWrap: "wrap" }}>
            {ids.map((i) => (
              <Media key={i} id={i} small photo />
            ))}
          </View>
        </>
      )}
      {(type === 2 || type === 3) && (
        <>
          {!clips.length && <Label muted>받은 파일이 없어요.</Label>}
          {clips.map((i) => (
            <View key={i} style={line}>
              <View style={flex}>
                <Label bold>{artists[i].name}</Label>
              </View>
              <Media id={i} />
            </View>
          ))}
        </>
      )}
    </View>
  );
  const sections = [
    {
      key: 4,
      icon: "heart",
      count: d.saved.filter((k) => d.ids.includes(Math.floor(k / 3))).length,
    },
    {
      key: 2,
      icon: "videocam",
      count: d.ids.filter((i) => mediaType(i) === "영상").length,
    },
    {
      key: 3,
      icon: "mic",
      count: d.ids.filter((i) => mediaType(i) === "음성").length,
    },
  ] as const;
  return (
    <Page label="보관함" key="home">
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded: type === 1 }}
        onPress={() => select(1)}
        style={{ gap: 14, paddingVertical: 8 }}
      >
        <View style={line}>
          <View style={flex}>
            <Label bold size={18}>
              사진
            </Label>
          </View>
          <Label muted>{d.ids.length}</Label>
          <Ionicons
            name={type === 1 ? "chevron-up" : "chevron-down"}
            size={17}
            color={c.sub}
          />
        </View>
        {type === 0 && (
          <View style={{ ...line, gap: 10 }}>
            {ids.slice(0, 3).map((id, index) => (
              <View key={id}>
                <Avatar id={id} size={size} square />
                {index === 2 && ids.length > 3 && (
                  <View
                    style={{
                      position: "absolute",
                      inset: 0,
                      backgroundColor: "#18142380",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: 18,
                    }}
                  >
                    <Text
                      style={{
                        color: "white",
                        fontSize: 22,
                        fontWeight: "700",
                      }}
                    >
                      +{ids.length - 3}
                    </Text>
                  </View>
                )}
              </View>
            ))}
          </View>
        )}{" "}
      </Pressable>
      {type === 1 && details}
      <View style={{ height: 1, backgroundColor: c.card }} />
      {sections.map(({ key, icon, count }) => (
        <View key={key} style={{ gap: 12 }}>
          {" "}
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ expanded: type === key }}
            onPress={() => select(key)}
            style={{ ...line, paddingVertical: 6 }}
          >
            <View
              style={{
                width: 44,
                height: 44,
                borderRadius: 15,
                backgroundColor: c.soft,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Ionicons name={icon} size={21} color={c.accent} />
            </View>
            <View style={flex}>
              <Label bold size={16}>
                {types[key]}
              </Label>
            </View>
            <Label muted>{count}</Label>
            <Ionicons
              name={type === key ? "chevron-up" : "chevron-down"}
              size={17}
              color={c.sub}
            />
          </Pressable>
          {type === key && details}
        </View>
      ))}
    </Page>
  );
}
