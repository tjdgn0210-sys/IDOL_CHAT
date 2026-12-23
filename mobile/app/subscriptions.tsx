import { useState } from "react";
import { Pressable, View, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { groups, Banner } from "../src/groups";
import {
  Page,
  Avatar,
  Label,
  Action,
  Button,
  Field,
  artists,
  useDemo,
  useColors,
  line,
  flex,
} from "../src/demo";
function Manage() {
  const d = useDemo(),
    [confirm, ask] = useState(-1);
  return (
    <Page back label="내 구독 관리">
      {!d.ids.length && <Label muted>구독 중인 아티스트가 없어요.</Label>}
      {d.ids.map((id) => {
        const { name, days } = artists[id];
        return (
          <View key={id} style={{ gap: 12 }}>
            <View style={line}>
              <Pressable
                onPress={() => d.profile(id)}
                style={{ ...line, flex: 1 }}
              >
                <Avatar id={id} size={46} square />
                <View style={flex}>
                  <Label bold>{name}</Label>
                  <Label muted size={12}>
                    함께한 지 {days}일
                  </Label>
                </View>
              </Pressable>
              <Action
                icon={
                  d.mutes.includes(id)
                    ? "notifications-off-outline"
                    : "notifications-outline"
                }
                label={name + " 알림"}
                press={() => d.toggle("mutes", id)}
              />
              <Button
                light
                label={confirm === id ? "취소" : "구독 해지"}
                press={() => ask(confirm === id ? -1 : id)}
              />
            </View>
            {confirm === id && (
              <Button
                label={name + " 구독 해지 확정"}
                press={() => {
                  d.setIds((old) => old.filter((i) => i !== id));
                  ask(-1);
                }}
              />
            )}
          </View>
        );
      })}
    </Page>
  );
}
export default function Store() {
  const c = useColors(),
    { view } = useLocalSearchParams();
  const [query, set] = useState(""),
    [search, toggle] = useState(false);
  if (view === "mine") return <Manage />;
  const goods = view === "goods";
  const term = query.trim().toLowerCase();
  const matches = groups.filter((g) =>
    [g.name, ...g.ids.map((id) => artists[id].name)].some((n) =>
      n.toLowerCase().includes(term),
    ),
  );
  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <View
        style={{
          ...line,
          justifyContent: "space-between",
          paddingHorizontal: 15,
          paddingVertical: 14,
        }}
      >
        <Action
          label="뒤로"
          icon="chevron-back"
          press={() =>
            router.canGoBack() ? router.back() : router.replace("/me")
          }
        />
        <Label bold size={21}>
          STORE
        </Label>
        <Action
          icon={search ? "close" : "search-outline"}
          label={search ? "검색 닫기" : "검색"}
          press={() => {
            toggle(!search);
            set("");
          }}
        />
      </View>
      <View style={{ ...line, gap: 0 }}>
        {["아티스트 구독", "굿즈샵"].map((label, i) => {
          const selected = goods === (i === 1);
          return (
            <Pressable
              key={label}
              accessibilityRole="tab"
              accessibilityState={{ selected }}
              onPress={() => {
                if (!selected) {
                  set("");
                  toggle(false);
                  router.setParams({ view: i ? "goods" : "members" });
                }
              }}
              style={{
                flex: 1,
                alignItems: "center",
                paddingVertical: 12,
                borderBottomWidth: 2,
                borderColor: selected ? c.accent : c.card,
              }}
            >
              <Label bold tint={selected} muted={!selected}>
                {label}
              </Label>
            </Pressable>
          );
        })}
      </View>
      <ScrollView
        key={view?.toString() ?? "members"}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ gap: 18, paddingBottom: 36 }}
      >
        {search ? (
          <View style={{ paddingHorizontal: 18 }}>
            <Field
              autoFocus
              placeholder="그룹 또는 멤버 검색"
              value={query}
              onChangeText={set}
            />
          </View>
        ) : (
          <View
            style={{
              paddingHorizontal: 21,
              paddingVertical: 18,
              backgroundColor: c.soft,
              gap: 5,
            }}
          >
            <Label bold size={19}>
              {goods ? "좋아하는 팀의 굿즈" : "그룹을 선택해 주세요"}
            </Label>
            <Label muted size={13}>
              {goods
                ? "포토카드 세트와 미니 포스터를 만나보세요"
                : "멤버별 프로필을 보고 구독할 수 있어요"}
            </Label>
          </View>
        )}
        {!matches.length && (
          <View style={{ padding: 20 }}>
            <Label muted>검색 결과가 없어요.</Label>
          </View>
        )}
        {matches.map((g) => (
          <Pressable
            key={g.name}
            accessibilityRole="button"
            onPress={() =>
              router.push({
                pathname: "/group",
                params: { team: g.name, view: goods ? "goods" : "members" },
              })
            }
            style={{
              marginHorizontal: 18,
              backgroundColor: c.bg,
              borderRadius: 20,
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.09,
              shadowRadius: 12,
              shadowColor: "#302439",
              elevation: 3,
            }}
          >
            <View
              style={{
                overflow: "hidden",
                borderRadius: 20,
                borderWidth: 1,
                borderColor: c.card,
              }}
            >
              <View style={{ backgroundColor: g.tone, paddingBottom: 5 }}>
                <Banner group={g} />
              </View>
              <View style={{ ...line, padding: 15 }}>
                <View style={{ flex: 1, gap: 4 }}>
                  <Label bold size={20}>
                    {g.name}
                  </Label>
                  <Label muted size={13}>
                    {goods
                      ? "포토카드 · 포스터"
                      : g.mood + " · " + g.ids.length + "인조"}
                  </Label>
                </View>
                <Ionicons name="chevron-forward" color={c.sub} size={19} />
              </View>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}
