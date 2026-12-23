import { useState } from "react";
import { Image, View } from "react-native";
export const groups = [
  {
    name: "LUMI",
    ids: [0, 2, 8, 9, 10],
    tone: "#f6deee",
    mood: "드림 팝",
    y: 1,
    end: 235,
    x: [165, 414, 635, 868, 1110],
  },
  {
    name: "NOVA",
    ids: [1, 3, 5, 7, 11],
    tone: "#dce1ef",
    mood: "얼터너티브 R&B",
    y: 238,
    end: 466,
    x: [150, 414, 635, 885, 1130],
  },
  {
    name: "MELLOW",
    ids: [6, 4, 12, 13, 14],
    tone: "#ffe4db",
    mood: "하이틴 팝",
    y: 470,
    end: 697,
    x: [160, 416, 640, 869, 1129],
  },
  {
    name: "BLUE HOUR",
    ids: [15, 16, 17, 18, 19],
    tone: "#d8edff",
    mood: "청춘 밴드",
    y: 701,
    end: 903,
    x: [145, 414, 637, 875, 1120],
  },
  {
    name: "VELORA",
    ids: [20, 21, 22, 23, 24],
    tone: "#e6dafb",
    mood: "댄스 팝",
    y: 907,
    end: 1094,
    x: [181, 406, 641, 862, 1103],
  },
  {
    name: "RALLY",
    ids: [25, 26, 27, 28, 29],
    tone: "#c8efec",
    mood: "힙합",
    y: 1099,
    end: 1253,
    x: [154, 405, 626, 868, 1114],
  },
];
export function groupFor(id: number) {
  return groups.find((g) => g.ids.includes(id))!;
}
export function Portrait({
  id,
  size,
  square,
  sharp = false,
}: {
  id: number;
  size: number;
  square: boolean;
  sharp?: boolean;
}) {
  const group = groupFor(id),
    scale = size / (group.end - group.y);
  return (
    <View
      style={{
        width: size,
        height: size,
        overflow: "hidden",
        borderRadius: sharp ? 0 : square ? size * 0.32 : size / 2,
      }}
    >
      <Image
        source={require("./groups.png")}
        style={{
          width: 1254 * scale,
          height: 1254 * scale,
          left: size / 2 - group.x[group.ids.indexOf(id)] * scale,
          top: -group.y * scale,
        }}
      />
    </View>
  );
}
export function Banner({ group }: { group: (typeof groups)[number] }) {
  const [width, setWidth] = useState(0);
  const scale = width / 1254;
  return (
    <View
      onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
      style={{
        width: "100%",
        height: Math.max(1, Math.floor((group.end - group.y) * scale)),
        overflow: "hidden",
        backgroundColor: group.tone,
      }}
    >
      {width > 0 && (
        <Image
          source={require("./groups.png")}
          style={{
            width,
            height: width,
            position: "absolute",
            left: 0,
            top: -group.y * scale,
          }}
        />
      )}
    </View>
  );
}
