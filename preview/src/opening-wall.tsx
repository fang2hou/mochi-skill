import { Wall } from "./wall";
import { CreateAgentPiece } from "./wall-agents";
import { BasicsPiece } from "./wall-basics";
import { EditorPiece, EventPiece, SkillPiece } from "./wall-pieces";
import {
  ClaimsPiece,
  FiguresPiece,
  MembersPiece,
  SettingsPiece,
} from "./wall-records";

// In the order in which they are read on the wall, from the top down and from left to right.
export function OpeningWall() {
  return (
    <Wall>
      <BasicsPiece />
      <CreateAgentPiece />
      <MembersPiece />
      <ClaimsPiece />
      <EventPiece />
      <FiguresPiece />
      <EditorPiece />
      <SettingsPiece />
      <SkillPiece />
    </Wall>
  );
}
