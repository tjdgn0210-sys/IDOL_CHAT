import { useState } from "react";
import { View, Pressable } from "react-native";
import { useLocalSearchParams, Redirect } from "expo-router";
import { Banner, groups } from "../src/groups";
import {
  Page,
  Avatar,
  Label,
  Action,
  Button,
  artists,
  useDemo,
  line,
  flex,
} from "../src/demo";

const products = [
  { title: "포토카드 세트", info: "멤버별 1장 · 총 5장", price: 12000 },
  { title: "단체 미니 포스터", info: "A4 가로형 · 1장", price: 8000 },
];
function Goods({ group }: { group: (typeof groups)[number] }) {
  const [qty, set] = useState([0, 0]),
    [stage, step] = useState(0);
  const total = products.reduce((sum, p, i) => sum + p.price * qty[i], 0);
  const won = (amount: number) => amount.toLocaleString("ko-KR") + "원";
  if (stage === 2)
    return (
      <>
        <Label bold size={19}>
          주문 체험을 마쳤어요
        </Label>
        <Label muted>실제 결제와 배송은 진행되지 않아요.</Label>
        <Button
          label="굿즈 다시 보기"
          press={() => {
            set([0, 0]);
            step(0);
          }}
        />
      </>
    );
  return (
    <>
      <Label muted size={13}>
        {stage ? "주문 확인 · " : ""}샘플 상품으로 실제 결제나 배송은 없어요.
      </Label>
      {products.map((p, i) =>
        stage && !qty[i] ? null : (
          <View key={p.title} style={{ gap: 12 }}>
            {!stage && (
              <View
                style={{
                  backgroundColor: group.tone,
                  padding: 17,
                  borderRadius: 16,
                }}
              >
                {i === 0 ? (
                  <View style={{ ...line, gap: 4, justifyContent: "center" }}>
                    {group.ids.map((id) => (
                      <View
                        key={id}
                        style={{
                          borderRadius: 6,
                          padding: 2,
                          paddingBottom: 9,
                          backgroundColor: "white",
                        }}
                      >
                        <Avatar id={id} size={39} square />
                      </View>
                    ))}
                  </View>
                ) : (
                  <Banner group={group} />
                )}
              </View>
            )}
            <View style={line}>
              <View style={{ flex: 1, gap: 5 }}>
                <Label bold>{p.title}</Label>
                <Label muted size={12}>
                  {p.info}
                </Label>
                <Label>{won(p.price)}</Label>
              </View>
              {stage ? (
                <Label>{qty[i]}개</Label>
              ) : (
                <View style={line}>
                  <Action
                    icon="remove-circle-outline"
                    label={p.title + " 빼기"}
                    press={() =>
                      set(qty.map((n, k) => (k === i ? Math.max(0, n - 1) : n)))
                    }
                  />
                  <Label bold>{qty[i]}</Label>
                  <Action
                    icon="add-circle-outline"
                    label={p.title + " 추가"}
                    press={() =>
                      set(
                        qty.map((n, k) => (k === i ? Math.min(99, n + 1) : n)),
                      )
                    }
                  />
                </View>
              )}
            </View>
          </View>
        ),
      )}
      {total > 0 && (
        <Button
          label={
            won(total) + (stage ? " · 모의 주문 완료하기" : " · 주문 확인")
          }
          press={() => step(stage + 1)}
        />
      )}
      {stage === 1 && <Button light label="수량 수정" press={() => step(0)} />}
    </>
  );
}
export default function Group() {
  const { team, view } = useLocalSearchParams();
  const group = groups.find((g) => g.name === team);
  const d = useDemo();
  if (!group) return <Redirect href="/subscriptions" />;
  return (
    <Page label={group.name} back>
      <View style={{ overflow: "hidden", borderRadius: 16 }}>
        <Banner group={group} />
      </View>
      <Label size={18} bold>
        {view === "goods" ? "굿즈샵" : "멤버 구독"}
      </Label>
      {view !== "goods" ? (
        <>
          {group.ids.map((id) => (
            <View key={id} style={line}>
              <Pressable
                onPress={() => d.profile(id)}
                style={{ ...line, flex: 1 }}
              >
                <Avatar id={id} size={55} square />
                <View style={{ ...flex, gap: 4 }}>
                  <Label bold size={17}>
                    {artists[id].name}
                  </Label>
                  <Label one muted size={12}>
                    {artists[id].status}
                  </Label>
                </View>
              </Pressable>
              {d.ids.includes(id) ? (
                <Button label="채팅" light press={() => d.open(id)} />
              ) : (
                <Button label="구독하기" press={() => d.promote(id)} />
              )}
            </View>
          ))}
          <Label muted size={12}>
            결제 없는 체험입니다. 메시지는 구독자에게 함께 발송돼요.
          </Label>
        </>
      ) : (
        <Goods group={group} />
      )}
    </Page>
  );
}
