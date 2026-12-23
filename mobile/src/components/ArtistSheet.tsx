import { useDemo } from "../demo";
import { ChatProfile } from "./RoomOptions";

export default function ArtistSheet() {
  const { selected, profile } = useDemo();
  return selected < 0 ? null : (
    <ChatProfile id={selected} close={() => profile(-1)} />
  );
}
