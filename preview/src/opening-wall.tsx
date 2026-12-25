import { useState } from "react";
import { isoOf, today } from "../../registry/ui/calendar-days";
import { Wall } from "./wall";
import {
  cornersOf,
  DayPiece,
  EditorPiece,
  EventPiece,
  FilesPiece,
  MeetingPiece,
  RoomPiece,
  SearchPiece,
  SettingsPiece,
  SkillPiece,
  StoragePiece,
  TokensPiece,
} from "./wall-pieces";

// In the order in which they are read on the wall, from the top down and from left to right.
export function OpeningWall() {
  const [day, setDay] = useState(() => isoOf(today()));
  const [chosen, setChosen] = useState(1);
  const [corner, setCorner] = useState(10);
  const corners = Object.fromEntries(
    Object.entries(cornersOf(corner)).map(([name, value]) => [
      name,
      `${value}px`,
    ]),
  );
  return (
    <Wall style={corners}>
      <DayPiece day={day} onDay={setDay} chosen={chosen} onChoose={setChosen} />
      <MeetingPiece day={day} onDay={setDay} chosen={chosen} />
      <EventPiece />
      <SettingsPiece />
      <EditorPiece />
      <StoragePiece />
      <FilesPiece />
      <SearchPiece />
      <SkillPiece />
      <RoomPiece />
      <TokensPiece corner={corner} onCorner={setCorner} />
    </Wall>
  );
}
