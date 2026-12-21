import { useState } from "react";
import { View, Pressable } from "react-native";
import {
  Page,
  Label,
  Avatar,
  Field,
  Chips,
  useDemo,
  artists,
  line,
  flex,
  useColors,
} from "../../src/demo";
const groups = ["전체", ...new Set(artists.map((a) => a.group))];
export default function Discover() {
  const d = useDemo(),
    c = useColors();
  const [query, set] = useState(""),
    [group, choose] = useState(0);
  const list = artists
    .filter(
      (a) =>
        (!group || a.group === groups[group]) &&
        (a.name + a.group).toLowerCase().includes(query.trim().toLowerCase()),
    )
    .sort(
      (a, b) => Number(d.ids.includes(a.id)) - Number(d.ids.includes(b.id)),
    );
  return (
    <Page label="아티스트">
      <Field
        placeholder="이름 또는 그룹 검색"
        value={query}
        onChangeText={set}
      />
      <Chips items={groups} value={group} choose={choose} />
      {!query && !group && (
        <>
          <Label bold size={18}>
            새로운 만남
          </Label>
          <View style={{ ...line, justifyContent: "space-around" }}>
            {artists.slice(6).map((a) => (
              <Pressable
                key={a.id}
                onPress={() => d.profile(a.id)}
                style={{ gap: 7, alignItems: "center" }}
              >
                <Avatar id={a.id} size={85} square />
                <Label bold>{a.name}</Label>
                <Label muted size={11}>
                  {a.group}
                </Label>
              </Pressable>
            ))}
          </View>
        </>
      )}
      <Label bold size={18}>
        {list.length ? "아티스트 " + list.length : "검색 결과가 없어요"}
      </Label>
      {list.map(({ name, id, group }) => (
        <Pressable key={id} onPress={() => d.profile(id)} style={line}>
          <Avatar id={id} />
          <View style={{ flex: 1, gap: 4 }}>
            <Label bold size={17}>
              {name}
            </Label>
            <Label muted size={12}>
              {group}
            </Label>
          </View>
          <View
            style={{
              backgroundColor: d.ids.includes(id) ? c.card : c.soft,
              paddingVertical: 8,
              paddingHorizontal: 14,
              borderRadius: 20,
            }}
          >
            <Label bold tint={!d.ids.includes(id)} size={13}>
              {d.ids.includes(id) ? "구독 중" : "프로필 보기"}
            </Label>
          </View>
        </Pressable>
      ))}
    </Page>
  );
}
