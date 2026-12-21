import { useState } from "react";
import { Switch, View } from "react-native";
import { router } from "expo-router";
import {
  Avatar,
  Page,
  Button,
  line,
  flex,
  useDemo,
  artists,
  Field,
  Label,
  Action,
  useColors,
} from "../../src/demo";
function Setting({
  text,
  value,
  set,
}: {
  text: string;
  value: boolean;
  set: (v: boolean) => void;
}) {
  return (
    <View style={{ ...line, justifyContent: "space-between" }}>
      <Label>{text}</Label>
      <Switch
        accessibilityLabel={text}
        value={value}
        trackColor={{ true: "#fa467e" }}
        onValueChange={set}
      />
    </View>
  );
}
export default function Me() {
  const d = useDemo(),
    c = useColors();
  const [edit, set] = useState<string | null>(null),
    [confirm, ask] = useState(-1);
  return (
    <Page
      label="내 정보"
      action={
        <Action
          icon={d.dark ? "sunny-outline" : "moon-outline"}
          label="테마 전환"
          press={() => d.setDark(!d.dark)}
        />
      }
    >
      <View
        style={{
          ...line,
          padding: 15,
          borderRadius: 20,
          backgroundColor: c.soft,
        }}
      >
        <View style={flex}>
          {edit === null ? (
            <Label bold size={20}>
              🌷 {d.name}
            </Label>
          ) : (
            <Field
              autoFocus
              value={edit}
              onChangeText={set}
              maxLength={12}
              placeholder="닉네임"
            />
          )}
        </View>
        <Button
          label={edit === null ? "닉네임 변경" : "저장"}
          press={() => {
            if (edit === null) set(d.name);
            else {
              if (edit.trim()) d.setName(edit.trim());
              set(null);
            }
          }}
        />
      </View>
      <Label bold size={18}>
        화면 및 채팅
      </Label>
      <Setting text="다크 모드" value={d.dark} set={d.setDark} />
      <Setting text="큰 말풍선 글씨" value={d.large} set={d.setLarge} />
      <Setting text="메시지 미리보기" value={d.preview} set={d.setPreview} />
      <Label bold size={18}>
        내 구독 {d.ids.length}
      </Label>
      <Label muted size={13}>
        종 아이콘으로 알림을 설정해 보세요. 데모에서는 실제 푸시가 발송되지
        않아요.
      </Label>
      {d.ids.map((i) => (
        <View key={i} style={{ gap: 10 }}>
          <View style={line}>
            <Avatar id={i} size={43} />
            <View style={flex}>
              <Label bold>{artists[i].name}</Label>
              <Label muted size={12}>
                함께한 지 {artists[i].days}일
              </Label>
            </View>
            <Action
              icon={
                d.mutes.includes(i)
                  ? "notifications-off-outline"
                  : "notifications-outline"
              }
              label={artists[i].name + " 알림"}
              press={() => d.toggle("mutes", i)}
            />
            <Button
              light
              label={confirm === i ? "취소" : "구독 해지"}
              press={() => ask(confirm === i ? -1 : i)}
            />
          </View>
          {confirm === i && (
            <Button
              label={artists[i].name + " 구독 해지 확정"}
              press={() => {
                d.setIds(d.ids.filter((x) => x !== i));
                ask(-1);
              }}
            />
          )}
        </View>
      ))}
      <Button label="로그인 · 회원가입" press={() => router.push("/login")} />
    </Page>
  );
}
