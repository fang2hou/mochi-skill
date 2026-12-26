import type { Step } from "../../registry/ui/together";
import { Wall } from "./wall";
import {
  ApprovalPiece,
  ChatPiece,
  CreateAgentPiece,
  RunPiece,
} from "./wall-agents";
import { BasicsPiece } from "./wall-basics";
import { EventPiece, SkillPiece } from "./wall-pieces";
import {
  ClaimsPiece,
  FiguresPiece,
  MembersPiece,
  SettingsPiece,
} from "./wall-records";

// In the order in which they are read on the wall, from the top down and from left to right.
export function OpeningWall({ onArranged }: { readonly onArranged: Step }) {
  return (
    <Wall onArranged={onArranged}>
      <BasicsPiece />
      <ChatPiece />
      <RunPiece />
      <ApprovalPiece />
      <EventPiece />
      <CreateAgentPiece />
      <ClaimsPiece />
      <MembersPiece />
      <FiguresPiece />
      <SettingsPiece />
      <SkillPiece />
    </Wall>
  );
}
