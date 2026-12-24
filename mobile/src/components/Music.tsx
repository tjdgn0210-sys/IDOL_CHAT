import { Spotlight, Shade, spotlights, details, poster } from "./Spotlight";
import { Ionicons } from "@expo/vector-icons";
import { useIsFocused } from "@react-navigation/native";
import { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  ScrollView,
} from "react-native";
import { Video, ResizeMode } from "expo-av";
import { router } from "expo-router";
import { groups } from "../groups";
import {
  Label,
  Field,
  Chips,
  artists,
  Avatar,
  useDemo,
  useColors,
} from "../demo";
const releases = [
  {
    title: "Pink Orbit",
    art: require("../music/song0.jpg"),
    song: require("../music/song0.m4a"),
  },
  {
    title: "After Dark",
    art: require("../music/song1.jpg"),
    song: require("../music/song1.m4a"),
  },
  {
    title: "Soda Pop",
    art: require("../music/song2.jpg"),
    song: require("../music/song2.m4a"),
  },
  {
    title: "Last Train",
    art: require("../music/song3.jpg"),
    song: require("../music/song3.m4a"),
  },
  {
    title: "Mirage",
    art: require("../music/song4.jpg"),
    song: require("../music/song4.m4a"),
  },
  {
    title: "Bounce",
    art: require("../music/song5.jpg"),
    song: require("../music/song5.m4a"),
  },
];
const clips = spotlights.map(details);
const white = { color: "white" } as const;
function Tool({
  icon,
  label,
  press,
  active = false,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  press: () => void;
  active?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={press}
      style={{
        width: 46,
        height: 48,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Ionicons name={icon} size={27} color={active ? "#ff497e" : "white"} />
    </Pressable>
  );
}
export default function Music() {
  const d = useDemo();
  const focused = useIsFocused(),
    c = useColors();
  const [panel, open] = useState<"feed" | "browse" | "saved" | "search">(
    "feed",
  );
  const grid = panel !== "feed",
    searching = panel === "search",
    library = panel === "saved";
  const [track, listen] = useState<number | null>(null);
  const [contentWidth, setWidth] = useState(0);
  function navigate(next: typeof panel) {
    open(next);
    setFilter(0);
    search("");
    listen(null);
  }
  const [query, search] = useState(""),
    [filter, setFilter] = useState(0);
  const [index, setIndex] = useState(0),
    [paused, pause] = useState(false),
    [mute, silence] = useState(true);
  const [saved, save] = useState<number[]>([]);
  const [{ width, height }, measure] = useState({ width: 0, height: 0 });
  const initScroll = useCallback(
    (node: ScrollView | null) => {
      if (node) node.scrollTo({ y: index * height, animated: false });
    },
    [grid, height],
  );
  const select = (i: number) => {
    setIndex(i);
    pause(false);
  };
  const term = query.trim().toLowerCase();
  const waiting = searching && !term;
  const matches = clips
    .map((clip, i) => ({ ...clip, i }))
    .filter(
      ({ team, title, i, feature }) =>
        !waiting &&
        (!library || saved.includes(i)) &&
        (!filter || (filter === 1 ? !!feature.video : !feature.video)) &&
        [team.name, title, feature.caption, artists[feature.id].name]
          .join(" ")
          .toLowerCase()
          .includes(term),
    );
  const available = contentWidth || width;
  const size = Math.max(1, Math.floor((available - 4) / 3));
  const avatarSize = Math.min(72, Math.floor((available - 80) / 4));
  const tracks = releases
    .map((r, i) => ({ ...r, i }))
    .filter(
      ({ title, i }) =>
        !library &&
        !filter &&
        !waiting &&
        (title + " " + groups[i].name).toLowerCase().includes(term),
    );
  const day = Math.floor(Date.now() / 86400000);
  const roles = ["보컬", "댄스", "연기", "작곡", "랩"];
  const people =
    term || library
      ? artists.filter((a) => {
          const group = groups.find((g) => g.name === a.group)!;
          return (
            (!library || d.favorites.includes(a.id)) &&
            [a.name, a.group, roles[group.ids.indexOf(a.id)]]
              .join(" ")
              .toLowerCase()
              .includes(term)
          );
        })
      : groups.map((_, i) => {
          const ids = groups[(i + day) % groups.length].ids;
          const fresh = ids.filter((id) => !d.ids.includes(id));
          const pool = fresh.length ? fresh : ids;
          return artists[pool[day % pool.length]];
        });
  const showPeople = !waiting && !filter && people.length > 0;
  return (
    <View
      style={{ flex: 1, backgroundColor: grid ? c.bg : "#100d14" }}
      onLayout={(e) => {
        const { width, height } = e.nativeEvent.layout;
        measure({ width, height });
      }}
    >
      {grid ? (
        <View style={{ flex: 1 }}>
          <View style={{ padding: 12, gap: 12 }}>
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
            >
              <Pressable
                accessibilityLabel="영상으로 돌아가기"
                onPress={() => navigate("feed")}
                hitSlop={8}
              >
                <Ionicons name="chevron-back" size={26} color={c.ink} />
              </Pressable>
              {!searching ? (
                <View style={{ flex: 1 }}>
                  <Label bold size={21}>
                    {library ? "저장됨" : "둘러보기"}
                  </Label>
                </View>
              ) : (
                <View style={{ flex: 1 }}>
                  <Field
                    autoFocus
                    placeholder="아티스트, 그룹, 곡, 활동 검색"
                    value={query}
                    onChangeText={(q) => {
                      listen(null);
                      search(q);
                    }}
                  />
                </View>
              )}
              {!searching && (
                <Pressable
                  hitSlop={8}
                  accessibilityLabel="검색 열기"
                  onPress={() => navigate("search")}
                >
                  <Ionicons name="search" color={c.ink} size={25} />
                </Pressable>
              )}
              {!!query && (
                <Pressable
                  onPress={() => {
                    listen(null);
                    search("");
                  }}
                >
                  <Label>지우기</Label>
                </Pressable>
              )}
            </View>
            {!searching && (
              <Chips
                items={["전체", "영상", "사진"]}
                value={filter}
                choose={(n) => {
                  listen(null);
                  setFilter(n);
                }}
              />
            )}
          </View>
          <ScrollView
            key={panel + filter}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ paddingBottom: 28 }}
          >
            <View onLayout={(e) => setWidth(e.nativeEvent.layout.width)} />
            {waiting && (
              <View style={{ padding: 20, gap: 18 }}>
                <Label bold>추천 검색어</Label>
                <Chips
                  items={["유나", "NOVA", "연습실", "보컬"]}
                  value={-1}
                  choose={(i) => search(["유나", "NOVA", "연습실", "보컬"][i])}
                />
              </View>
            )}
            {showPeople && (
              <View style={{ width: "100%", paddingVertical: 10, gap: 12 }}>
                <View style={{ paddingHorizontal: 16 }}>
                  <Label bold size={16}>
                    {library
                      ? "관심 아티스트"
                      : term
                        ? "아티스트"
                        : "오늘의 아티스트"}
                  </Label>
                </View>
                <ScrollView
                  horizontal
                  key={filter + term}
                  keyboardShouldPersistTaps="handled"
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={{
                    gap: 16,
                    paddingHorizontal: 16,
                    paddingBottom: 8,
                  }}
                >
                  {people.map((a) => {
                    const liked = d.favorites.includes(a.id);
                    return (
                      <View
                        key={a.id}
                        style={{
                          width: avatarSize,
                          alignItems: "center",
                          gap: 5,
                        }}
                      >
                        <Pressable
                          accessibilityLabel={a.name + " 프로필 보기"}
                          onPress={() => d.profile(a.id)}
                          style={{ alignItems: "center", gap: 7 }}
                        >
                          <Avatar id={a.id} size={avatarSize} />
                          <Label bold size={14}>
                            {a.name}
                          </Label>
                        </Pressable>
                        <Pressable
                          hitSlop={5}
                          onPress={() =>
                            router.push({
                              pathname: "/group",
                              params: { team: a.group },
                            })
                          }
                        >
                          <Label muted size={11}>
                            {a.group}
                          </Label>
                        </Pressable>
                        <Pressable
                          accessibilityLabel={
                            a.name + (liked ? " 관심 해제" : " 관심 저장")
                          }
                          hitSlop={6}
                          onPress={() => d.toggle("favorites", a.id)}
                          style={{
                            position: "absolute",
                            right: -2,
                            top: avatarSize - 24,
                            padding: 5,
                            borderRadius: 20,
                            backgroundColor: c.bg,
                          }}
                        >
                          <Ionicons
                            name={liked ? "heart" : "heart-outline"}
                            size={16}
                            color={liked ? c.accent : c.sub}
                          />
                        </Pressable>
                      </View>
                    );
                  })}
                </ScrollView>
              </View>
            )}
            {library && matches.length > 0 && (
              <View style={{ padding: 16 }}>
                <Label size={16} bold>
                  북마크
                </Label>
              </View>
            )}
            <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
              {matches.map(({ i, title, feature }) => (
                <Pressable
                  key={i}
                  accessibilityLabel={artists[feature.id].name + " " + title}
                  onPress={() => {
                    select(i);
                    navigate("feed");
                  }}
                  style={{
                    width: "33.333%",
                    borderWidth: 1,
                    borderColor: c.bg,
                    height: size * 1.32,
                    overflow: "hidden",
                    alignItems: "center",
                    backgroundColor: "#211624",
                  }}
                >
                  {poster(feature, size + 3, size * 1.32)}
                  <View style={{ position: "absolute", right: 7, top: 7 }}>
                    <Ionicons
                      name={
                        feature
                          ? feature.video
                            ? "chatbubbles"
                            : "image"
                          : "play"
                      }
                      color="white"
                      size={15}
                    />
                  </View>
                  <Text
                    style={{
                      ...white,
                      position: "absolute",
                      bottom: 0,
                      width: "100%",
                      backgroundColor: "#100c18aa",
                      padding: 7,
                      fontWeight: "700",
                      fontSize: 12,
                    }}
                  >
                    {artists[feature.id].name}
                  </Text>
                </Pressable>
              ))}
            </View>
            {tracks.length > 0 && (
              <View style={{ gap: 12, padding: 16 }}>
                <Label bold size={16}>
                  싱글 미리듣기
                </Label>
                <ScrollView
                  keyboardShouldPersistTaps="handled"
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={{ gap: 14 }}
                >
                  {tracks.map(({ title, art, i }) => (
                    <Pressable
                      key={title}
                      accessibilityLabel={title + " 미리듣기"}
                      onPress={() => listen(track === i ? null : i)}
                      style={{ gap: 4 }}
                    >
                      <Image
                        source={art}
                        style={{ width: 116, height: 116, borderRadius: 9 }}
                      />
                      <View style={{ position: "absolute", top: 84, right: 6 }}>
                        <Ionicons
                          name={track === i ? "pause-circle" : "play-circle"}
                          color="white"
                          size={25}
                        />
                      </View>
                      <Label bold size={13}>
                        {title}
                      </Label>
                      <Label muted size={12}>
                        {groups[i].name}
                      </Label>
                    </Pressable>
                  ))}
                </ScrollView>
                {focused && track !== null && (
                  <Video
                    key={track}
                    source={releases[track].song}
                    shouldPlay
                    style={{ width: 1, height: 1 }}
                    onPlaybackStatusUpdate={(s) => {
                      if (s.isLoaded && s.didJustFinish) listen(null);
                    }}
                  />
                )}
              </View>
            )}
            {!waiting && !matches.length && !showPeople && !tracks.length && (
              <View style={{ padding: 24 }}>
                <Label muted>
                  {library
                    ? "피드에서 북마크로 사진과 영상을, 하트로 아티스트를 저장해 보세요."
                    : "검색 결과가 없어요."}
                </Label>
              </View>
            )}
          </ScrollView>
        </View>
      ) : (
        height > 0 && (
          <>
            <ScrollView
              key={height}
              pagingEnabled
              snapToInterval={height}
              decelerationRate="fast"
              showsVerticalScrollIndicator={false}
              scrollEventThrottle={16}
              ref={initScroll}
              onScroll={(e) => {
                const next = Math.max(
                  0,
                  Math.min(
                    clips.length - 1,
                    Math.round(e.nativeEvent.contentOffset.y / height),
                  ),
                );
                if (next !== index) select(next);
              }}
            >
              {clips.map(({ team, source, feature }, i) => (
                <View
                  key={i}
                  style={{
                    width,
                    height,
                    justifyContent: "center",
                    overflow: "hidden",
                    backgroundColor: [
                      "#23151c",
                      "#151623",
                      "#23170d",
                      "#101e23",
                      "#1c1423",
                      "#0f231a",
                    ][groups.indexOf(team)],
                  }}
                >
                  {feature && poster(feature, width, height)}
                  {source && i === index && focused ? (
                    <View style={StyleSheet.absoluteFill} pointerEvents="none">
                      <Video
                        source={source}
                        isLooping
                        isMuted={mute}
                        shouldPlay={!paused}
                        resizeMode={
                          feature ? ResizeMode.COVER : ResizeMode.CONTAIN
                        }
                        videoStyle={{ width: "100%", height: "100%" }}
                        style={{ width, height }}
                      />
                    </View>
                  ) : null}
                  {feature && <Shade item={feature} />}
                  {!!source && (
                    <Pressable
                      accessibilityLabel={paused ? "재생" : "일시정지"}
                      style={[
                        StyleSheet.absoluteFill,
                        { justifyContent: "center", alignItems: "center" },
                      ]}
                      onPress={() => pause(!paused)}
                    >
                      {paused && (
                        <Ionicons name="play-circle" size={68} color="white" />
                      )}
                    </Pressable>
                  )}
                  <View
                    style={{
                      position: "absolute",
                      right: 9,
                      bottom: 25,
                      gap: 8,
                    }}
                  >
                    {!!source && (
                      <Tool
                        label={mute ? "소리 켜기" : "소리 끄기"}
                        icon={
                          mute ? "volume-mute-outline" : "volume-high-outline"
                        }
                        press={() => silence(!mute)}
                      />
                    )}
                    <Tool
                      label={
                        saved.includes(i)
                          ? "저장 취소"
                          : source
                            ? "영상 저장"
                            : "사진 저장"
                      }
                      icon={saved.includes(i) ? "bookmark" : "bookmark-outline"}
                      active={saved.includes(i)}
                      press={() =>
                        save((old) =>
                          old.includes(i)
                            ? old.filter((x) => x !== i)
                            : [...old, i],
                        )
                      }
                    />
                  </View>
                  <View
                    style={{
                      position: "absolute",
                      left: 18,
                      right: 65,
                      bottom: 23,
                      gap: 9,
                    }}
                  >
                    <Spotlight item={feature} />
                  </View>
                </View>
              ))}
            </ScrollView>
            <View
              style={{
                position: "absolute",
                top: 8,
                left: 18,
                right: 8,
                flexDirection: "row",
                alignItems: "center",
                gap: 16,
              }}
            >
              <Text style={{ ...white, fontSize: 21, fontWeight: "800" }}>
                피드
              </Text>
              {(["browse", "saved"] as const).map((key) => (
                <Pressable key={key} hitSlop={5} onPress={() => navigate(key)}>
                  <Text style={{ ...white, fontWeight: "600", fontSize: 15 }}>
                    {key === "browse" ? "둘러보기" : "저장됨"}
                  </Text>
                </Pressable>
              ))}
              <View style={{ flex: 1 }} />
              <Tool
                label="검색 열기"
                icon="search"
                press={() => navigate("search")}
              />
            </View>
          </>
        )
      )}
    </View>
  );
}
