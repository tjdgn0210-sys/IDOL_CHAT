import { useState } from "react";
import { View, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Label, Field, Button, useDemo, line, flex, useColors } from "../demo";
import { Cover } from "./RoomOptions";

export default function MyProfile({ center = false }: { center?: boolean }) {
  const d = useDemo(),
    c = useColors();
  const [editing, edit] = useState(false);
  const [name, setName] = useState(""),
    [status, setStatus] = useState("");
  function toggle() {
    setName(d.name);
    setStatus(d.status);
    edit(!editing);
  }
  return (
    <View style={{ gap: 14 }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="내 프로필 편집"
        onPress={toggle}
        style={
          center
            ? { alignItems: "center", gap: 14, paddingVertical: 16 }
            : { ...line, paddingVertical: 5, gap: 16 }
        }
      >
        <View
          style={{
            width: center ? 106 : 68,
            height: center ? 106 : 68,
            borderRadius: center ? 53 : 25,
            overflow: "hidden",
            backgroundColor: c.soft,
          }}
        >
          <Cover id={8} />
        </View>
        <View
          style={
            center ? { alignItems: "center", gap: 6 } : { ...flex, gap: 6 }
          }
        >
          <View style={{ ...line, gap: 7 }}>
            <View style={{ flexShrink: 1 }}>
              <Label bold one size={20}>
                {d.name}
              </Label>
            </View>
            <View
              style={{
                borderRadius: 8,
                backgroundColor: c.soft,
                paddingHorizontal: 6,
                paddingVertical: 2,
              }}
            >
              <Label bold tint size={11}>
                나
              </Label>
            </View>
          </View>
          <Label muted one size={14}>
            {d.status || "상태 메시지 입력"}
          </Label>
        </View>
        <Ionicons
          style={
            center ? { position: "absolute", right: 10, top: 18 } : undefined
          }
          name={editing ? "close" : "pencil-outline"}
          size={19}
          color={c.sub}
        />
      </Pressable>
      {editing && (
        <>
          <Field
            accessibilityLabel="내 이름"
            placeholder="닉네임"
            value={name}
            onChangeText={setName}
            maxLength={12}
          />
          <Field
            accessibilityLabel="상태 메시지"
            placeholder="상태 메시지"
            value={status}
            onChangeText={setStatus}
            maxLength={60}
          />
          {name.trim() ? (
            <Button
              label="저장"
              press={() => {
                d.setName(name.trim());
                d.setStatus(status.trim());
                edit(false);
              }}
            />
          ) : (
            <Label tint>닉네임을 입력해 주세요.</Label>
          )}
        </>
      )}
    </View>
  );
}
