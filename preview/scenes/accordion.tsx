import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "../../registry/ui/accordion";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./accordion.css";

const texts = defineTexts({
  ja: {
    badge: "社員証を忘れた",
    badgeAnswer: "受付で借ります。",
    leave: "休みの申請は？",
    leaveAnswer: "前日までに。",
    costs: "交通費はいつ？",
    costsAnswer: "翌月の給与日に。",
  },
  zh: {
    badge: "忘带工牌了？",
    badgeAnswer: "前台领临时卡。",
    leave: "怎么请假？",
    leaveAnswer: "提前一天说。",
    costs: "车费何时报？",
    costsAnswer: "随下月工资发。",
  },
  en: {
    badge: "Lost badge?",
    badgeAnswer: "Ask at reception.",
    leave: "Time off?",
    leaveAnswer: "Ask a day ahead.",
    costs: "Travel costs?",
    costsAnswer: "With your pay.",
  },
});

export default function AccordionScene() {
  const t = useTexts(texts);
  const beat = useBeats(1500);
  return (
    <Scene name="accordion" beat={beat}>
      <Accordion
        className="pv-questions"
        multiple={false}
        value={[beat === 1 ? "leave" : "badge"]}
      >
        <AccordionItem value="badge">
          <AccordionTrigger>{t.badge}</AccordionTrigger>
          <AccordionPanel>{t.badgeAnswer}</AccordionPanel>
        </AccordionItem>
        <AccordionItem value="leave">
          <AccordionTrigger>{t.leave}</AccordionTrigger>
          <AccordionPanel>{t.leaveAnswer}</AccordionPanel>
        </AccordionItem>
        <AccordionItem value="costs">
          <AccordionTrigger>{t.costs}</AccordionTrigger>
          <AccordionPanel>{t.costsAnswer}</AccordionPanel>
        </AccordionItem>
      </Accordion>
    </Scene>
  );
}
