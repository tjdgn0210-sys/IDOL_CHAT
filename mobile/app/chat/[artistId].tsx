import { useState, useRef } from "react";
import {
  KeyboardAvoidingView,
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
import { Media, mediaType } from "../../src/components/Media";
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
    muted = d.mutes.includes(id),
    pinned = d.pins.includes(id);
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
        <Pressable style={{ ...line, flex: 1 }} onPress={() => d.profile(id)}>
          <Avatar id={id} size={39} />
          <View>
            <Label bold size={17}>
              {a.name}
            </Label>
            <Label muted size={11}>
              {a.group}
            </Label>
          </View>
        </Pressable>
        <View style={{ backgroundColor: c.soft, borderRadius: 18, padding: 9 }}>
          <Label tint bold size={13}>
            ♥ +{a.days}일
          </Label>
        </View>
        <Action icon="menu" label="채팅 설정" press={() => show(!menu)} />
      </View>
      {menu && (
        <View style={{ padding: 10 }}>
          <Chips
            items={[
              pinned ? "고정 해제" : "상단 고정",
              muted ? "알림 켜기" : "알림 끄기",
              "프로필",
            ]}
            value={-1}
            choose={(n) => {
              if (n === 2) d.profile(id);
              else d.toggle(n ? "mutes" : "pins", id);
              show(false);
            }}
          />
        </View>
      )}
      <ScrollView
        ref={scroll}
        onContentSizeChange={() =>
          scroll.current?.scrollToEnd({ animated: false })
        }
        style={{ flex: 1, backgroundColor: c.room }}
        contentContainerStyle={{ padding: 14, gap: 10 }}
      >
        <View style={{ alignSelf: "center" }}>
          <Label muted size={12}>
            오늘
          </Label>
        </View>
        <View style={line}>
          <Avatar id={id} size={34} />
          <Label bold>{a.name}</Label>
        </View>
        <Bubble body={d.name + " 안녕 🫶"} saveId={id * 3} />
        <Bubble body={messages(id, d.name)[1]} saveId={id * 3 + 1} />
        <View style={{ marginLeft: 42, gap: 10, alignItems: "flex-start" }}>
          <Media id={id} photo />
          {!!mediaType(id) && <Media id={id} />}
        </View>
        <Bubble body={a.last} time={a.time} saveId={id * 3 + 2} />
        {d.replies[id]?.map((r, i) => (
          <Bubble key={i} {...r} />
        ))}
      </ScrollView>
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
