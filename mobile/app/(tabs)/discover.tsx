import { useState } from "react";
import { View, Pressable } from "react-native";

import {
  Page,
  Label,
  Avatar,
  Field,
  Action,
  useDemo,
  artists,
  line,
  flex,
} from "../../src/demo";
import MyProfile from "../../src/components/MyProfile";
export default function Discover() {
  const d = useDemo();
  const [searching, search] = useState(false),
    [query, set] = useState("");
  const term = query.trim().toLowerCase();
  const list = artists
    .filter((a) => (a.name + a.group).toLowerCase().includes(term))
    .sort((a, b) => a.name.localeCompare(b.name, "ko"));
  return (
    <Page
      label="아티스트"
      action={
        <Action
          icon={searching ? "close" : "search-outline"}
          label={searching ? "검색 닫기" : "검색"}
          press={() => {
            search(!searching);
            set("");
          }}
        />
      }
    >
      {searching ? (
        <Field
          autoFocus
          placeholder="이름 또는 그룹 검색"
          value={query}
          onChangeText={set}
        />
      ) : (
        <MyProfile />
      )}
      <View
        style={{ height: 1, backgroundColor: d.dark ? "#33333d" : "#eeeef2" }}
      />
      <Label muted bold size={13}>
        {term ? "검색 결과" : "친구"} {list.length}
      </Label>
      {!list.length && <Label muted>검색 결과가 없어요.</Label>}
      {list.map((a) => (
        <Pressable
          key={a.id}
          accessibilityRole="button"
          onPress={() => d.profile(a.id)}
          style={({ pressed }) => ({
            ...line,
            gap: 14,
            opacity: pressed ? 0.6 : 1,
          })}
        >
          <Avatar id={a.id} size={51} />
          <View style={{ ...flex, gap: 4 }}>
            <Label bold size={16}>
              {a.name}
            </Label>
            <Label one muted size={13}>
              {a.status}
            </Label>
          </View>
        </Pressable>
      ))}
    </Page>
  );
}
