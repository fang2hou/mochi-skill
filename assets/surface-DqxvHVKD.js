import{En as e,Hc as t,J as n,Nc as r,O as i,Os as a,Vc as o,Y as s,_n as c,ac as l,ea as u,fn as d,hn as f,hs as p,ii as m,ni as h,nr as g,oc as _,oi as v,q as y,s as b,tr as x,vi as S}from"./index-DhEqkKWZ.js";import{t as C}from"./pin-B019fHHk.js";import{t as w}from"./toggle-DHEGS4D3.js";var T=t(o(),1),E=_(),D={title:{ja:`サーフェス`,zh:`表面`,en:`Surface`},group:`layout`,order:1},O=h({ja:{tones:`色調`,tonesNote:`中のスクロール領域の端も、同じ色に溶け込みます。`,outline:`枠線`,radius:`角の丸み`,side:`一部だけ明るさを変える`,sideNote:`クラスを付けた要素の中だけが切り替わり、そこから開くメニューも同じ明るさになります。`,party:`年末の餅つき`,joined:`参加`,people:[`鈴木 健`,`田中 葵`,`高橋 蓮`],you:`あなた`,answer:`参加の返事`,yes:`行く`,maybe:`未定`,no:`行けない`,note:`幹事への伝言`,bring:`エプロンを持っていく`,remind:`前日に知らせる`,rice:`食べる個数`,pin:`固定`,send:`返事を送る`,more:`その他`,calendar:`予定表に追加`,copy:`招待リンクをコピー`,leave:`招待を断る`},zh:{tones:`色调`,tonesNote:`里面的滚动区域，边缘也会淡入同一个颜色。`,outline:`描边`,radius:`圆角`,side:`只切换一部分的明暗`,sideNote:`只有带类名的元素内部会切换，从中打开的菜单也保持同样的明暗。`,party:`年终捣年糕`,joined:`参加`,people:[`林 晓雯`,`陈 志远`,`周 子涵`],you:`你`,answer:`是否参加`,yes:`参加`,maybe:`待定`,no:`不参加`,note:`给组织者留言`,bring:`自带围裙`,remind:`提前一天提醒`,rice:`想吃几个`,pin:`置顶`,send:`提交回复`,more:`更多`,calendar:`加入日历`,copy:`复制邀请链接`,leave:`谢绝邀请`},en:{tones:`Tones`,tonesNote:`A scroll area inside fades into the same colour.`,outline:`Outline`,radius:`Corners`,side:`Switch one part only`,sideNote:`Only the element with the class changes, and a menu opened from it keeps the same side.`,party:`Year-end mochi making`,joined:`Going`,people:[`Emma Clark`,`Noah Reed`,`Mia Stone`],you:`You`,answer:`Your answer`,yes:`Going`,maybe:`Maybe`,no:`Can’t go`,note:`A note to the host`,bring:`Bring an apron`,remind:`Remind me the day before`,rice:`How many to eat`,pin:`Pin`,send:`Send reply`,more:`More`,calendar:`Add to calendar`,copy:`Copy the invitation link`,leave:`Decline the invitation`}}),k=[`surface`,`subtle`,`sunken`,`accent`,`ai`,`success`,`warning`,`danger`],A=[`control`,`section`,`card`,`dialog`,`sheet`];function j(){let t=m(O),[o,h]=(0,T.useState)(`yes`);return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(`div`,{className:`pv-surface-side__row`,children:[(0,E.jsx)(`h4`,{children:t.party}),(0,E.jsx)(l,{tone:`accent`,children:t.joined})]}),(0,E.jsxs)(n,{children:[t.people.map(e=>(0,E.jsx)(y,{name:e,size:`small`},e)),(0,E.jsx)(y,{name:t.you,size:`small`,tone:`accent`,children:t.you})]}),(0,E.jsx)(u,{label:t.answer,fill:!0,options:[{value:`yes`,label:t.yes},{value:`maybe`,label:t.maybe},{value:`no`,label:t.no}],value:o,onValueChange:h}),(0,E.jsx)(S,{"aria-label":t.note,placeholder:t.note}),(0,E.jsx)(i,{label:t.rice,defaultValue:6,max:10}),(0,E.jsx)(x,{control:(0,E.jsx)(g,{defaultChecked:!0}),children:t.bring}),(0,E.jsx)(x,{control:(0,E.jsx)(s,{defaultChecked:!0}),controlAtEnd:!0,children:t.remind}),(0,E.jsxs)(`div`,{className:`pv-surface-side__row`,children:[(0,E.jsx)(w,{tone:`outline`,defaultPressed:!0,leading:(0,E.jsx)(p,{icon:C,size:16}),children:t.pin}),(0,E.jsxs)(d,{children:[(0,E.jsx)(e,{render:(0,E.jsx)(a,{tone:`secondary`,trailing:(0,E.jsx)(p,{icon:r,size:16}),children:t.more})}),(0,E.jsxs)(f,{children:[(0,E.jsx)(c,{children:t.calendar}),(0,E.jsx)(c,{children:t.copy}),(0,E.jsx)(c,{tone:`danger`,children:t.leave})]})]}),(0,E.jsx)(a,{tone:`primary`,children:t.send})]})]})}function M(){let e=m(O);return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(b,{title:e.tones,props:[`tone`],note:e.tonesNote,code:{ja:`import { Surface, type SurfaceTone } from "./ui/surface";

const tones: readonly SurfaceTone[] = [
  "surface",
  "subtle",
  "sunken",
  "accent",
  "ai",
  "success",
  "warning",
  "danger",
];

<div>
  {tones.map((tone) => (
    <Surface
      key={tone}
      tone={tone}
      radius="control"
    >
      {tone}
    </Surface>
  ))}
</div>`,zh:`import { Surface, type SurfaceTone } from "./ui/surface";

const tones: readonly SurfaceTone[] = [
  "surface",
  "subtle",
  "sunken",
  "accent",
  "ai",
  "success",
  "warning",
  "danger",
];

<div>
  {tones.map((tone) => (
    <Surface
      key={tone}
      tone={tone}
      radius="control"
    >
      {tone}
    </Surface>
  ))}
</div>`,en:`import { Surface, type SurfaceTone } from "./ui/surface";

const tones: readonly SurfaceTone[] = [
  "surface",
  "subtle",
  "sunken",
  "accent",
  "ai",
  "success",
  "warning",
  "danger",
];

<div>
  {tones.map((tone) => (
    <Surface
      key={tone}
      tone={tone}
      radius="control"
    >
      {tone}
    </Surface>
  ))}
</div>`},children:(0,E.jsx)(`div`,{className:`pv-surface-grid`,children:k.map(e=>(0,E.jsx)(v,{tone:e,radius:`control`,className:`pv-surface-tile`,children:e},e))})}),(0,E.jsx)(b,{title:e.side,props:[`dark`,`light`],note:e.sideNote,code:{ja:`import { ChevronDown, Pin } from "lucide-react";
import { useState } from "react";
import { Avatar, AvatarGroup } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { CheckBox } from "./ui/check-box";
import { Choice } from "./ui/choice";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";
import { SegmentedControl } from "./ui/segmented-control";
import { Slider } from "./ui/slider";
import { Surface } from "./ui/surface";
import { Switch } from "./ui/switch";
import { Toggle } from "./ui/toggle";

function Invitation() {
  const [answer, setAnswer] = useState("yes");
  return (
    <>
      <div>
        <h4>年末の餅つき</h4>
        <Badge tone="accent">参加</Badge>
      </div>
      <AvatarGroup>
        {function map() { [native code] }((name) => (
          <Avatar key={name} name={name} size="small" />
        ))}
        <Avatar name="あなた" size="small" tone="accent">
          あなた
        </Avatar>
      </AvatarGroup>
      <SegmentedControl
        label="参加の返事"
        fill
        options={[
          { value: "yes", label: "行く" },
          { value: "maybe", label: "未定" },
          { value: "no", label: "行けない" },
        ]}
        value={answer}
        onValueChange={setAnswer}
      />
      <Input aria-label="幹事への伝言" placeholder="幹事への伝言" />
      <Slider label="食べる個数" defaultValue={6} max={10} />
      <Choice control={<CheckBox defaultChecked />}>エプロンを持っていく</Choice>
      <Choice control={<Switch defaultChecked />} controlAtEnd>
        前日に知らせる
      </Choice>
      <div>
        <Toggle
          tone="outline"
          defaultPressed
          leading={<Icon icon={Pin} size={16} />}
        >
          固定
        </Toggle>
        <Menu>
          <MenuTrigger
            render={
              <Button
                tone="secondary"
                trailing={<Icon icon={ChevronDown} size={16} />}
              >
                その他
              </Button>
            }
          />
          <MenuContent>
            <MenuItem>予定表に追加</MenuItem>
            <MenuItem>招待リンクをコピー</MenuItem>
            <MenuItem tone="danger">招待を断る</MenuItem>
          </MenuContent>
        </Menu>
        <Button tone="primary">返事を送る</Button>
      </div>
    </>
  );
}

<div>
  <div className="light pv-surface-side">
    <Surface tone="surface">
      <Invitation />
    </Surface>
  </div>
  <div className="dark pv-surface-side">
    <Surface tone="accent">
      <Invitation />
    </Surface>
  </div>
</div>`,zh:`import { ChevronDown, Pin } from "lucide-react";
import { useState } from "react";
import { Avatar, AvatarGroup } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { CheckBox } from "./ui/check-box";
import { Choice } from "./ui/choice";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";
import { SegmentedControl } from "./ui/segmented-control";
import { Slider } from "./ui/slider";
import { Surface } from "./ui/surface";
import { Switch } from "./ui/switch";
import { Toggle } from "./ui/toggle";

function Invitation() {
  const [answer, setAnswer] = useState("yes");
  return (
    <>
      <div>
        <h4>年终捣年糕</h4>
        <Badge tone="accent">参加</Badge>
      </div>
      <AvatarGroup>
        {function map() { [native code] }((name) => (
          <Avatar key={name} name={name} size="small" />
        ))}
        <Avatar name="你" size="small" tone="accent">
          你
        </Avatar>
      </AvatarGroup>
      <SegmentedControl
        label="是否参加"
        fill
        options={[
          { value: "yes", label: "参加" },
          { value: "maybe", label: "待定" },
          { value: "no", label: "不参加" },
        ]}
        value={answer}
        onValueChange={setAnswer}
      />
      <Input aria-label="给组织者留言" placeholder="给组织者留言" />
      <Slider label="想吃几个" defaultValue={6} max={10} />
      <Choice control={<CheckBox defaultChecked />}>自带围裙</Choice>
      <Choice control={<Switch defaultChecked />} controlAtEnd>
        提前一天提醒
      </Choice>
      <div>
        <Toggle
          tone="outline"
          defaultPressed
          leading={<Icon icon={Pin} size={16} />}
        >
          置顶
        </Toggle>
        <Menu>
          <MenuTrigger
            render={
              <Button
                tone="secondary"
                trailing={<Icon icon={ChevronDown} size={16} />}
              >
                更多
              </Button>
            }
          />
          <MenuContent>
            <MenuItem>加入日历</MenuItem>
            <MenuItem>复制邀请链接</MenuItem>
            <MenuItem tone="danger">谢绝邀请</MenuItem>
          </MenuContent>
        </Menu>
        <Button tone="primary">提交回复</Button>
      </div>
    </>
  );
}

<div>
  <div className="light pv-surface-side">
    <Surface tone="surface">
      <Invitation />
    </Surface>
  </div>
  <div className="dark pv-surface-side">
    <Surface tone="accent">
      <Invitation />
    </Surface>
  </div>
</div>`,en:`import { ChevronDown, Pin } from "lucide-react";
import { useState } from "react";
import { Avatar, AvatarGroup } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { CheckBox } from "./ui/check-box";
import { Choice } from "./ui/choice";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";
import { SegmentedControl } from "./ui/segmented-control";
import { Slider } from "./ui/slider";
import { Surface } from "./ui/surface";
import { Switch } from "./ui/switch";
import { Toggle } from "./ui/toggle";

function Invitation() {
  const [answer, setAnswer] = useState("yes");
  return (
    <>
      <div>
        <h4>Year-end mochi making</h4>
        <Badge tone="accent">Going</Badge>
      </div>
      <AvatarGroup>
        {function map() { [native code] }((name) => (
          <Avatar key={name} name={name} size="small" />
        ))}
        <Avatar name="You" size="small" tone="accent">
          You
        </Avatar>
      </AvatarGroup>
      <SegmentedControl
        label="Your answer"
        fill
        options={[
          { value: "yes", label: "Going" },
          { value: "maybe", label: "Maybe" },
          { value: "no", label: "Can’t go" },
        ]}
        value={answer}
        onValueChange={setAnswer}
      />
      <Input aria-label="A note to the host" placeholder="A note to the host" />
      <Slider label="How many to eat" defaultValue={6} max={10} />
      <Choice control={<CheckBox defaultChecked />}>Bring an apron</Choice>
      <Choice control={<Switch defaultChecked />} controlAtEnd>
        Remind me the day before
      </Choice>
      <div>
        <Toggle
          tone="outline"
          defaultPressed
          leading={<Icon icon={Pin} size={16} />}
        >
          Pin
        </Toggle>
        <Menu>
          <MenuTrigger
            render={
              <Button
                tone="secondary"
                trailing={<Icon icon={ChevronDown} size={16} />}
              >
                More
              </Button>
            }
          />
          <MenuContent>
            <MenuItem>Add to calendar</MenuItem>
            <MenuItem>Copy the invitation link</MenuItem>
            <MenuItem tone="danger">Decline the invitation</MenuItem>
          </MenuContent>
        </Menu>
        <Button tone="primary">Send reply</Button>
      </div>
    </>
  );
}

<div>
  <div className="light pv-surface-side">
    <Surface tone="surface">
      <Invitation />
    </Surface>
  </div>
  <div className="dark pv-surface-side">
    <Surface tone="accent">
      <Invitation />
    </Surface>
  </div>
</div>`},children:(0,E.jsxs)(`div`,{className:`pv-surface-sides`,children:[(0,E.jsx)(`div`,{className:`light pv-surface-side`,children:(0,E.jsx)(v,{tone:`surface`,className:`pv-surface-side__card`,children:(0,E.jsx)(j,{})})}),(0,E.jsx)(`div`,{className:`dark pv-surface-side`,children:(0,E.jsx)(v,{tone:`accent`,className:`pv-surface-side__card`,children:(0,E.jsx)(j,{})})})]})}),(0,E.jsx)(b,{title:e.outline,props:[`outlined`],code:{ja:`import { Surface, type SurfaceTone } from "./ui/surface";

const tones: readonly SurfaceTone[] = [
  "surface",
  "subtle",
  "sunken",
  "accent",
  "ai",
  "success",
  "warning",
  "danger",
];

<div>
  {tones.map((tone) => (
    <Surface
      key={tone}
      tone={tone}
      radius="control"
      outlined
    >
      {tone}
    </Surface>
  ))}
</div>`,zh:`import { Surface, type SurfaceTone } from "./ui/surface";

const tones: readonly SurfaceTone[] = [
  "surface",
  "subtle",
  "sunken",
  "accent",
  "ai",
  "success",
  "warning",
  "danger",
];

<div>
  {tones.map((tone) => (
    <Surface
      key={tone}
      tone={tone}
      radius="control"
      outlined
    >
      {tone}
    </Surface>
  ))}
</div>`,en:`import { Surface, type SurfaceTone } from "./ui/surface";

const tones: readonly SurfaceTone[] = [
  "surface",
  "subtle",
  "sunken",
  "accent",
  "ai",
  "success",
  "warning",
  "danger",
];

<div>
  {tones.map((tone) => (
    <Surface
      key={tone}
      tone={tone}
      radius="control"
      outlined
    >
      {tone}
    </Surface>
  ))}
</div>`},children:(0,E.jsx)(`div`,{className:`pv-surface-grid`,children:k.map(e=>(0,E.jsx)(v,{tone:e,radius:`control`,outlined:!0,className:`pv-surface-tile`,children:e},e))})}),(0,E.jsx)(b,{title:e.radius,props:[`radius`],code:{ja:`import { Surface, type SurfaceRadius } from "./ui/surface";

const radii: readonly SurfaceRadius[] = [
  "control",
  "section",
  "card",
  "dialog",
  "sheet",
];

<div>
  {radii.map((radius) => (
    <Surface
      key={radius}
      radius={radius}
      outlined
    >
      {radius}
    </Surface>
  ))}
</div>`,zh:`import { Surface, type SurfaceRadius } from "./ui/surface";

const radii: readonly SurfaceRadius[] = [
  "control",
  "section",
  "card",
  "dialog",
  "sheet",
];

<div>
  {radii.map((radius) => (
    <Surface
      key={radius}
      radius={radius}
      outlined
    >
      {radius}
    </Surface>
  ))}
</div>`,en:`import { Surface, type SurfaceRadius } from "./ui/surface";

const radii: readonly SurfaceRadius[] = [
  "control",
  "section",
  "card",
  "dialog",
  "sheet",
];

<div>
  {radii.map((radius) => (
    <Surface
      key={radius}
      radius={radius}
      outlined
    >
      {radius}
    </Surface>
  ))}
</div>`},children:(0,E.jsx)(`div`,{className:`pv-surface-grid`,children:A.map(e=>(0,E.jsx)(v,{radius:e,outlined:!0,className:`pv-surface-tile pv-surface-tile--tall`,children:e},e))})})]})}export{M as default,D as meta};