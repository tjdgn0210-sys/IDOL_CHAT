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
import { groups, Portrait } from "../groups";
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
    song: require("../music/song0.mp4"),
    pose: require("../music/pose0.mp4"),
  },
  {
    title: "After Dark",
    art: require("../music/song1.jpg"),
    song: require("../music/song1.mp4"),
    pose: require("../music/pose1.mp4"),
  },
  {
    title: "Soda Pop",
    art: require("../music/song2.jpg"),
    song: require("../music/song2.mp4"),
    pose: require("../music/pose2.mp4"),
  },
  {
    title: "Last Train",
    art: require("../music/song3.jpg"),
    song: require("../music/song3.mp4"),
    pose: require("../music/pose3.mp4"),
  },
  {
    title: "Mirage",
    art: require("../music/song4.jpg"),
    song: require("../music/song4.mp4"),
    pose: require("../music/pose4.mp4"),
  },
  {
    title: "Bounce",
    art: require("../music/song5.jpg"),
    song: require("../music/song5.mp4"),
    pose: require("../music/pose5.mp4"),
  },
];
const clips = Array.from({ length: 12 }, (_, i) => {
  const team = groups[i % 6],
    album = releases[i % 6],
    pose = (i + Math.floor(i / 6)) % 2 === 0;
  return {
    team,
    album,
    pose,
    title: pose ? "포즈 챌린지" : "싱글",
    source: pose ? album.pose : album.song,
  };
});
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
  const [grid, show] = useState(false),
    [query, search] = useState(""),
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
  const matches = clips
    .map((clip, i) => ({ ...clip, i }))
    .filter(
      ({ team, album, title, i, pose }) =>
        (!filter ||
          (filter === 1 ? pose : filter === 2 ? !pose : saved.includes(i))) &&
        [
          team.name,
          album.title,
          title,
          ...team.ids.map((id) => artists[id].name),
        ]
          .join(" ")
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
    );
  const size = (width - 4) / 3;
  const term = query.trim().toLowerCase();
  const day = Math.floor(Date.now() / 86400000);
  const roles = ["보컬", "댄스", "연기", "작곡", "랩"];
  const people =
    term || filter === 3
      ? artists.filter((a) => {
          const group = groups.find((g) => g.name === a.group)!;
          return (
            (filter !== 3 || d.favorites.includes(a.id)) &&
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
  const showPeople = (filter === 0 || filter === 3) && people.length > 0;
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
                onPress={() => show(false)}
                hitSlop={8}
              >
                <Ionicons name="chevron-back" size={26} color={c.ink} />
              </Pressable>
              <View style={{ flex: 1 }}>
                <Field
                  placeholder="아티스트, 그룹, 곡, 활동 검색"
                  value={query}
                  onChangeText={search}
                />
              </View>
              {!!query && (
                <Pressable onPress={() => search("")}>
                  <Label>지우기</Label>
                </Pressable>
              )}
            </View>
            <Chips
              items={["전체", "챌린지", "싱글", "저장"]}
              value={filter}
              choose={setFilter}
            />
          </View>
          <ScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{
              flexDirection: "row",
              flexWrap: "wrap",
              gap: 2,
            }}
          >
            {showPeople && (
              <View style={{ width: "100%", paddingVertical: 10, gap: 12 }}>
                <View style={{ paddingHorizontal: 16 }}>
                  <Label bold size={16}>
                    {filter === 3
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
                      <View key={a.id} style={{ alignItems: "center", gap: 5 }}>
                        <Pressable
                          accessibilityLabel={a.name + " 프로필 보기"}
                          onPress={() => d.profile(a.id)}
                          style={{ alignItems: "center", gap: 7 }}
                        >
                          <Avatar id={a.id} size={72} />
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
                            top: 48,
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
            {matches.map(({ team, album, pose, i, title }) => (
              <Pressable
                key={i}
                accessibilityLabel={team.name + " " + title}
                onPress={() => {
                  select(i);
                  show(false);
                }}
                style={{
                  width: size,
                  height: size * 1.32,
                  overflow: "hidden",
                  alignItems: "center",
                  backgroundColor: "#211624",
                }}
              >
                {pose ? (
                  <Portrait id={team.ids[2]} size={size * 1.5} square />
                ) : (
                  <Image
                    source={album.art}
                    style={{ width: size, height: size, marginTop: size * 0.1 }}
                  />
                )}
                <View style={{ position: "absolute", right: 7, top: 7 }}>
                  <Ionicons name="play" color="white" size={15} />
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
                  {team.name}
                </Text>
              </Pressable>
            ))}
            {!matches.length && !showPeople && (
              <View style={{ padding: 24 }}>
                <Label muted>
                  {filter === 3 && !term
                    ? "저장한 영상과 관심 아티스트가 여기에 모여요."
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
              {clips.map(({ team, album, pose, source, title }, i) => (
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
                    ][i % 6],
                  }}
                >
                  {!pose && (
                    <Image
                      source={album.art}
                      blurRadius={42}
                      style={{
                        ...StyleSheet.absoluteFillObject,
                        width,
                        height,
                        opacity: 0.45,
                      }}
                    />
                  )}
                  {i === index && focused ? (
                    <View pointerEvents="none">
                      <Video
                        source={source}
                        isLooping
                        isMuted={mute}
                        shouldPlay={!paused}
                        resizeMode={ResizeMode.CONTAIN}
                        videoStyle={{ width: "100%", height: "100%" }}
                        style={{ width, height }}
                      />
                    </View>
                  ) : (
                    <Image
                      source={album.art}
                      style={{ width, height: width }}
                    />
                  )}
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
                  <View
                    style={{
                      position: "absolute",
                      right: 9,
                      bottom: 25,
                      gap: 8,
                    }}
                  >
                    <Tool
                      label={mute ? "소리 켜기" : "소리 끄기"}
                      icon={
                        mute ? "volume-mute-outline" : "volume-high-outline"
                      }
                      press={() => silence(!mute)}
                    />
                    <Tool
                      label={saved.includes(i) ? "저장 취소" : "영상 저장"}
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
                    <Pressable
                      onPress={() =>
                        router.push({
                          pathname: "/group",
                          params: { team: team.name },
                        })
                      }
                      style={{
                        flexDirection: "row",
                        gap: 9,
                        alignItems: "center",
                      }}
                    >
                      <Avatar id={team.ids[0]} size={37} />
                      <Text
                        style={{ ...white, fontWeight: "800", fontSize: 17 }}
                      >
                        {team.name}
                      </Text>
                      <Text
                        style={{
                          ...white,
                          fontSize: 12,
                          borderWidth: 1,
                          borderColor: "#ffffff88",
                          padding: 5,
                          borderRadius: 8,
                        }}
                      >
                        멤버 보기
                      </Text>
                    </Pressable>
                    <Text style={{ ...white, fontSize: 15 }}>
                      {pose
                        ? "2초마다 포즈 바꾸기  #포즈챌린지"
                        : album.title + "  #싱글"}
                    </Text>
                    <Text style={{ ...white, fontSize: 13 }}>
                      ♫ {album.title} · {team.name}
                    </Text>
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
              <Text style={{ ...white, fontSize: 22, fontWeight: "800" }}>
                발견
              </Text>
              <View style={{ flex: 1 }} />
              <Tool label="영상 검색" icon="search" press={() => show(true)} />
            </View>
          </>
        )
      )}
    </View>
  );
}
