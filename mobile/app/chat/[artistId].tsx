import { PhotoMessage, albums } from "../../src/components/Photos";
import { Cover, Drawer, palette } from "../../src/components/RoomOptions";
import { useState, useRef } from "react";
import {
  KeyboardAvoidingView,
  Image,
  Platform,
  ScrollView,
  View,
  Pressable,
} from "react-native";
import { useLocalSearchParams, Redirect } from "expo-router";
import {
  messages,
  artists,
  Avatar,
  Label,
  line,
  flex,
  Back,
  Action,
  Field,
  useDemo,
  useColors,
  Chips,
} from "../../src/demo";
import Bubble from "../../src/components/MessageBubble";
import { Media, clipsByArtist } from "../../src/components/Media";
export default function Room() {
  const id = Number(useLocalSearchParams().artistId);
  const d = useDemo(),
    c = useColors();
  const [draft, set] = useState(""),
    [menu, show] = useState(false),
    [emoji, smile] = useState(false);
  const scroll = useRef<ScrollView>(null);
  if (!d.ids.includes(id)) return <Redirect href="/discover" />;
  const a = artists[id],
    wall = d.rooms[id]?.wallpaper ?? 0;
  function submit() {
    if (draft.trim()) {
      d.send(id, draft.trim());
      set("");
      smile(false);
    }
  }
  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: c.bg }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={{ ...line, padding: 13 }}>
        <Back />
        <Pressable
          onPress={() => d.profile(id)}
          style={{ flex: 1, alignItems: "center", gap: 3 }}
        >
          <Label bold size={18}>
            {a.name}
          </Label>
          <Label tint size={12}>
            ❤️ +{a.days}
          </Label>
        </Pressable>
        <Action icon="menu" label="채팅 설정" press={() => show(true)} />
      </View>
      {menu && <Drawer id={id} close={() => show(false)} />}
      <View
        style={{
          flex: 1,
          backgroundColor:
            typeof wall === "string"
              ? c.room
              : (palette(d.dark, c.room)[wall] ?? c.room),
        }}
      >
        {typeof wall === "string" && (
          <Image
            accessibilityLabel="내 사진 배경"
            source={{ uri: wall }}
            resizeMode="cover"
            style={{ position: "absolute", width: "100%", height: "100%" }}
          />
        )}
        {wall === 5 && <Cover id={a.cover} />}
        <ScrollView
          ref={scroll}
          onContentSizeChange={() =>
            scroll.current?.scrollToEnd({ animated: false })
          }
          style={{
            flex: 1,
            backgroundColor:
              typeof wall === "string" || wall === 5
                ? d.dark
                  ? "#15151bc9"
                  : "#ffffffa6"
                : "transparent",
          }}
          contentContainerStyle={{ padding: 14, gap: 10 }}
        >
          <View style={{ alignSelf: "center" }}>
            <Label muted size={12}>
              오늘
            </Label>
          </View>
          <Pressable
            accessibilityLabel={a.name + " 프로필"}
            onPress={() => d.profile(id)}
            style={{ ...line, alignSelf: "flex-start" }}
          >
            <Avatar id={id} size={34} />
            <Label bold>{a.name}</Label>
          </Pressable>
          <Bubble body={d.roomName(id) + " 안녕 🫶"} saveId={id * 3} />
          <Bubble body={messages(id, d.roomName(id))[1]} saveId={id * 3 + 1} />
          <View style={{ marginLeft: 42, gap: 10, alignItems: "flex-start" }}>
            {albums(id).map((items, n) => (
              <PhotoMessage key={n} id={id} items={items} />
            ))}
            {clipsByArtist
              .filter((clip) => clip.id === id)
              .map((clip) => (
                <Media key={clip.type} clip={clip} />
              ))}
          </View>
          <Bubble body={a.last} time={a.time} saveId={id * 3 + 2} />
          {d.replies[id]?.map((r, i) => (
            <Bubble key={i} {...r} />
          ))}
        </ScrollView>
      </View>
      {emoji && (
        <View style={{ padding: 10 }}>
          <Chips
            items={["🥰", "🤍", "👏", "😭", "🫶", "✨"]}
            value={-1}
            choose={(i) => {
              const next = draft + ["🥰", "🤍", "👏", "😭", "🫶", "✨"][i];
              if (next.length <= 200) set(next);
            }}
          />
        </View>
      )}
      <View style={{ ...line, padding: 12, gap: 8 }}>
        <Action
          icon="happy-outline"
          label="이모지"
          press={() => smile(!emoji)}
        />
        <View style={flex}>
          <Field
            placeholder="답장 입력"
            maxLength={200}
            value={draft}
            onChangeText={set}
            onSubmitEditing={submit}
          />
        </View>
        <Action
          icon="arrow-up-circle"
          active={!!draft.trim()}
          label="전송"
          press={submit}
        />
      </View>
    </KeyboardAvoidingView>
  );
}
