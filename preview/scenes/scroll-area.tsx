import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "../../registry/ui/scroll-area.css";
import "./scroll-area.css";

const texts = defineTexts({
  ja: "引き継ぎのメモです。毎週月曜の朝、共有の受信箱を見てください。急ぎの用件には星が付いています。返事に迷ったら、去年の同じ月のやり取りが参考になります。請求書は二十日までに経理へ回します。植木の水やりは水曜と金曜。困ったときは、いつでも声をかけてください。",
  zh: "写给接手的你：每周一早上先看一眼公共邮箱，急事都标了星。拿不准怎么回，就翻翻去年同月的往来邮件。发票请在二十号之前交给财务。窗边的绿植，周三和周五各浇一次水。遇到麻烦别客气，随时来找我，我就在三楼靠窗的位置。",
  en: "A few notes as you take over. On Monday mornings, look through the shared inbox first; anything urgent has a star. If you are not sure how to reply, last year’s letters from the same month will help. Invoices go to accounts by the twentieth. The plants by the window want water on Wednesdays and Fridays. And if you get stuck, just come and find me.",
});

export default function ScrollAreaScene() {
  const t = useTexts(texts);
  const beat = useBeats(1000);
  return (
    <Scene name="scroll-area" beat={beat}>
      <div className="ui-scroll-area pv-notes" data-scrollable data-scrolling>
        <p>{t}</p>
        <div className="ui-scroll-area__fade ui-scroll-area__fade--top" />
        <div className="ui-scroll-area__fade ui-scroll-area__fade--bottom" />
        <div className="ui-scroll-area__track">
          <div className="ui-scroll-area__thumb" />
        </div>
      </div>
    </Scene>
  );
}
