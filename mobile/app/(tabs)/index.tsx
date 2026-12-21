import { useState } from "react";
import { Text, View, Pressable } from "react-native";
import { router } from "expo-router";
import { Ionicons as Icon } from "@expo/vector-icons";
import {
  Page,
  Label,
  Avatar,
  Field,
  Chips,
  Action,
  useDemo,
  artists,
  row,
  line,
  flex,
  pink,
  useColors,
} from "../../src/demo";
export default function Chats() {
  const d = useDemo(),
    c = useColors();
  const [search, toggle] = useState(false),
    [query, set] = useState(""),
    [filter, choose] = useState(0),
    [menu, show] = useState(-1);
  const pinned = (i: number) => d.pins.includes(i);
  const list = d.ids
    .filter(
      (i) =>
        (filter === 0 || (filter === 1 ? d.counts[i] : pinned(i))) &&
        (artists[i].name + artists[i].group)
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
    )
    .sort((a, b) => Number(pinned(b)) - Number(pinned(a)));
  return (
    <Page
      label="채팅"
      action={
        <View style={line}>
          <Action
            icon={search ? "close" : "search-outline"}
            label="검색"
            press={() => {
              toggle(!search);
              set("");
            }}
          />
          <Action
            icon="person-add-outline"
            label="아티스트 추가"
            press={() => router.navigate("/discover")}
          />
        </View>
      }
    >
      {search && (
        <Field
          placeholder="아티스트 또는 그룹 검색"
          value={query}
          onChangeText={set}
        />
      )}
      <Chips
        items={[
          "전체 " + d.ids.length,
          "안 읽음 " + d.ids.filter((i) => d.counts[i]).length,
          "고정 " + d.ids.filter(pinned).length,
        ]}
        value={filter}
        choose={choose}
      />
      {list.map((i) => {
        const a = artists[i],
          last = d.replies[i]?.slice(-1)[0],
          muted = d.mutes.includes(i);
        return (
          <View key={i} style={{ gap: 12 }}>
            <View style={{ ...line, paddingVertical: 3 }}>
              <Pressable onPress={() => d.profile(i)}>
                <Avatar id={i} size={58} />
              </Pressable>
              <Pressable
                style={{ ...line, flex: 1 }}
                onLongPress={() => show(i)}
                onPress={() => d.open(i)}
              >
                <View style={{ flex: 1, gap: 6 }}>
                  <View style={{ ...row, gap: 4 }}>
                    <Label bold size={18}>
                      {a.name}
                    </Label>
                    <Icon name="checkmark-circle" size={15} color={pink} />
                    {pinned(i) && (
                      <Icon name="pin" color={c.accent} size={15} />
                    )}
                    {muted && (
                      <Icon name="notifications-off" color={c.sub} size={14} />
                    )}
                    <Label muted size={11}>
                      {a.group}
                    </Label>
                  </View>
                  <Label one muted>
                    {d.preview ? last?.body || a.last : "미리보기 숨김"}
                  </Label>
                </View>
                <View style={{ alignItems: "flex-end", height: 47, gap: 7 }}>
                  <Label size={11} muted>
                    {last?.time || a.time}
                  </Label>
                  {!!d.counts[i] && (
                    <Text
                      style={{
                        backgroundColor: pink,
                        color: "white",
                        borderRadius: 11,
                        overflow: "hidden",
                        minWidth: 21,
                        textAlign: "center",
                        lineHeight: 21,
                        fontWeight: "700",
                        fontSize: 12,
                      }}
                    >
                      {d.counts[i]}
                    </Text>
                  )}
                </View>
              </Pressable>
            </View>
            {menu === i && (
              <View style={line}>
                <Chips
                  items={[
                    pinned(i) ? "고정 해제" : "상단 고정",
                    muted ? "알림 켜기" : "알림 끄기",
                    "닫기",
                  ]}
                  value={-1}
                  choose={(n) => {
                    if (n < 2) d.toggle(n ? "mutes" : "pins", i);
                    show(-1);
                  }}
                />
              </View>
            )}
          </View>
        );
      })}
      {!list.length && (
        <Label muted>
          {query
            ? "검색 결과가 없어요"
            : filter === 1
              ? "모두 읽었어요"
              : filter === 2
                ? "대화를 길게 눌러 상단에 고정해 보세요"
                : "아티스트를 구독해 보세요"}
        </Label>
      )}
      <Pressable onPress={() => router.navigate("/discover")} style={line}>
        <View
          style={{
            backgroundColor: c.soft,
            borderRadius: 31,
            width: 58,
            height: 58,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon name="add" size={30} color={c.accent} />
        </View>
        <Label tint bold>
          아티스트 찾기
        </Label>
      </Pressable>
    </Page>
  );
}
