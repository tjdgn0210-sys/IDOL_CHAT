import { useState } from "react";
import { View } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { pink, Page, Label, Field, Button, Chips, useDemo } from "../src/demo";
export default function Login() {
  const d = useDemo();
  const [mode, choose] = useState(0),
    [name, set] = useState(""),
    [error, warn] = useState("");
  const [email, update] = useState("demo@example.com"),
    [password, type] = useState("demo1234");
  function submit() {
    if (!/^[^@ ]+@example\.com$/.test(email) || password.length < 6)
      return warn(
        "example.com 이메일과 6자 이상 테스트 비밀번호를 사용하세요.",
      );
    if (mode && !name.trim()) return warn("닉네임을 입력해 주세요.");
    if (mode) d.setName(name.trim());
    router.replace("/");
  }
  return (
    <Page back label="시작하기">
      <View style={{ alignItems: "center", gap: 12, padding: 14 }}>
        <Ionicons name="chatbubble-ellipses" size={66} color={pink} />
        <Label bold size={29}>
          IDOL CHAT
        </Label>
        <Label muted>좋아하는 아티스트와 나누는 하루</Label>
      </View>
      <Chips
        items={["로그인", "회원가입"]}
        value={mode}
        choose={(i) => {
          choose(i);
          warn("");
        }}
      />
      <Label muted size={13}>
        화면 체험용입니다. 실제 계정은 생성되지 않아요. 예시 정보만 사용해
        주세요.
      </Label>
      {mode === 1 && (
        <Field
          value={name}
          onChangeText={set}
          maxLength={12}
          placeholder="닉네임"
        />
      )}
      <Field
        autoComplete="off"
        autoCapitalize="none"
        keyboardType="email-address"
        placeholder="이메일"
        value={email}
        onChangeText={update}
      />
      <Field
        autoComplete="off"
        secureTextEntry
        value={password}
        onChangeText={type}
        placeholder="테스트 비밀번호"
      />
      {!!error && <Label tint>{error}</Label>}
      <Button label={mode ? "회원가입 체험" : "로그인 체험"} press={submit} />
      <Button
        light
        label="게스트로 둘러보기"
        press={() => router.replace("/")}
      />
    </Page>
  );
}
