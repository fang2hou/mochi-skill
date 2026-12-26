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
    badge: "社員証を忘れたら？",
    badgeAnswer: "受付で一日用のカードを借りられます。",
    leave: "休みはいつまでに申請？",
    leaveAnswer: "前日の夕方までなら大丈夫です。",
    costs: "交通費はいつ入る？",
    costsAnswer: "翌月の給与と一緒に入ります。",
  },
  zh: {
    badge: "忘带工牌怎么办？",
    badgeAnswer: "到前台领一张当天的临时卡。",
    leave: "请假要提前几天？",
    leaveAnswer: "前一天下班之前说一声就行。",
    costs: "车费什么时候报销？",
    costsAnswer: "随下个月的工资一起发。",
  },
  en: {
    badge: "Forgot your badge?",
    badgeAnswer: "Reception has a card for the day.",
    leave: "How early to ask for leave?",
    leaveAnswer: "By the evening before is fine.",
    costs: "When are fares paid back?",
    costsAnswer: "With your next month’s pay.",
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
