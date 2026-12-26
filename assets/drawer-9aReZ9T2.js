import{t as e}from"./link-EX3lkBec.js";import{Ai as t,En as n,Fi as r,Hc as i,Ii as a,Li as o,Mi as s,Ni as c,Os as l,Pi as u,Ri as d,Vc as f,fn as p,hn as m,hs as h,ii as g,ji as _,mn as v,ni as y,o as b,oc as x,s as S,zc as C}from"./index-DhEqkKWZ.js";import{t as w}from"./share-2-DLUCy40P.js";var T={name:`list-filter`,size:24,node:[[`path`,{d:`M2 5h20`,key:`1fs1ex`}],[`path`,{d:`M6 12h12`,key:`8npq4p`}],[`path`,{d:`M9 19h6`,key:`456am0`}]]};T.node;var E=C(T),D=i(f(),1),O=x(),k={title:{ja:`ドロワー`,zh:`抽屉`,en:`Drawer`},group:`overlays`,order:10},A=y({ja:{sides:`出てくる向き`,sidesNote:`縁に向かって引き戻すと閉じます。`,right:`右から`,left:`左から`,bottom:`下から`,top:`上から`,notices:`通知`,noNotices:`新しい通知はありません。届いたらここに表示されます。`,close:`閉じる`,openSettings:`設定を開く`,scene:`絞り込みと共有`,sceneNote:`横からは項目の多い画面を、下からは短い操作を出します。`,filter:`絞り込み`,filterText:`一覧に表示する会議を期間と参加者で絞り込みます。`,period:`期間`,week:`この1週間`,month:`この1か月`,all:`すべての期間`,guests:`参加者`,sato:`佐藤`,suzuki:`鈴木`,takahashi:`高橋`,tanaka:`田中`,reset:`リセット`,apply:`適用する`,share:`共有`,shareMinutes:`議事録を共有`,shareText:`リンクを知っている参加者だけが閲覧できます。`,cancel:`キャンセル`,copyLink:`リンクをコピー`},zh:{sides:`方向`,sidesNote:`拖回边缘即可关闭。`,right:`从右侧`,left:`从左侧`,bottom:`从底部`,top:`从顶部`,notices:`通知`,noNotices:`没有新通知。收到后会显示在这里。`,close:`关闭`,openSettings:`打开设置`,scene:`筛选与分享`,sceneNote:`内容多的从侧边打开，简短的操作从底部打开。`,filter:`筛选`,filterText:`按时间范围和参会人筛选列表中的会议。`,period:`时间范围`,week:`最近一周`,month:`最近一个月`,all:`全部时间`,guests:`参会人`,sato:`林晓雯`,suzuki:`陈宇`,takahashi:`赵一帆`,tanaka:`王思远`,reset:`重置`,apply:`应用`,share:`分享`,shareMinutes:`分享会议纪要`,shareText:`只有拿到链接的参会人才能查看。`,cancel:`取消`,copyLink:`复制链接`},en:{sides:`Side`,sidesNote:`Drag it back to its edge to close it.`,right:`From the right`,left:`From the left`,bottom:`From the bottom`,top:`From the top`,notices:`Notifications`,noNotices:`Nothing new. Notifications will show up here.`,close:`Close`,openSettings:`Open settings`,scene:`Filtering and sharing`,sceneNote:`From the side for a longer form, from the bottom for a short action.`,filter:`Filter`,filterText:`Choose which meetings to list, by period and guest.`,period:`Period`,week:`Past week`,month:`Past month`,all:`All time`,guests:`Guests`,sato:`Maya`,suzuki:`Owen`,takahashi:`Ines`,tanaka:`Theo`,reset:`Reset`,apply:`Apply`,share:`Share`,shareMinutes:`Share the minutes`,shareText:`Only guests with the link can read them.`,cancel:`Cancel`,copyLink:`Copy link`}});function j(){let e=g(A),i=[{value:`week`,label:e.week},{value:`month`,label:e.month},{value:`all`,label:e.all}],f=[e.sato,e.suzuki,e.takahashi,e.tanaka],[y,b]=(0,D.useState)(!1),[x,S]=(0,D.useState)(`month`),[C,w]=(0,D.useState)([e.sato]),T=e=>w(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e]);return(0,O.jsxs)(t,{open:y,onOpenChange:b,children:[(0,O.jsx)(d,{render:(0,O.jsx)(l,{tone:`secondary`,leading:(0,O.jsx)(h,{icon:E})}),children:e.filter}),(0,O.jsxs)(c,{children:[(0,O.jsxs)(a,{children:[(0,O.jsx)(o,{children:e.filter}),(0,O.jsx)(u,{children:e.filterText}),(0,O.jsx)(s,{})]}),(0,O.jsxs)(_,{className:`pv-drawer-fields`,children:[(0,O.jsxs)(`div`,{className:`pv-drawer-field`,children:[(0,O.jsx)(`span`,{className:`ui-label`,children:e.period}),(0,O.jsxs)(p,{children:[(0,O.jsx)(n,{render:(0,O.jsx)(l,{tone:`secondary`}),children:i.find(e=>e.value===x)?.label}),(0,O.jsx)(m,{align:`start`,children:(0,O.jsx)(v,{label:e.period,value:x,options:i,onChange:S})})]})]}),(0,O.jsxs)(`div`,{className:`pv-drawer-field`,children:[(0,O.jsx)(`span`,{className:`ui-label`,children:e.guests}),(0,O.jsx)(`div`,{className:`pv-drawer-members`,children:f.map(e=>(0,O.jsx)(l,{tone:C.includes(e)?`primary`:`secondary`,size:`small`,"aria-pressed":C.includes(e),onClick:()=>T(e),children:e},e))})]})]}),(0,O.jsxs)(r,{children:[(0,O.jsx)(l,{tone:`ghost`,onClick:()=>w([]),children:e.reset}),(0,O.jsx)(l,{tone:`primary`,onClick:()=>b(!1),children:e.apply})]})]})]})}function M(){let n=g(A),i=[[`right`,n.right],[`left`,n.left],[`bottom`,n.bottom],[`top`,n.top]];return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(S,{title:n.sides,props:[`side`],note:n.sidesNote,code:{ja:`import { Button } from "./ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  type DrawerSide,
  DrawerTitle,
  DrawerTrigger,
} from "./ui/drawer";

const sides: readonly (readonly [DrawerSide, string])[] = [
  ["right", "右から"],
  ["left", "左から"],
  ["bottom", "下から"],
  ["top", "上から"],
];

{sides.map(([side, label]) => (
  <Drawer key={side} side={side}>
    <DrawerTrigger render={<Button tone="secondary" />}>
      {label}
    </DrawerTrigger>
    <DrawerContent>
      <DrawerHeader>
        <DrawerTitle>通知</DrawerTitle>
        <DrawerDescription>新しい通知はありません。届いたらここに表示されます。</DrawerDescription>
        <DrawerClose />
      </DrawerHeader>
      <DrawerFooter>
        <DrawerClose render={<Button tone="ghost" />}>
          閉じる
        </DrawerClose>
        <Button tone="primary">設定を開く</Button>
      </DrawerFooter>
    </DrawerContent>
  </Drawer>
))}`,zh:`import { Button } from "./ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  type DrawerSide,
  DrawerTitle,
  DrawerTrigger,
} from "./ui/drawer";

const sides: readonly (readonly [DrawerSide, string])[] = [
  ["right", "从右侧"],
  ["left", "从左侧"],
  ["bottom", "从底部"],
  ["top", "从顶部"],
];

{sides.map(([side, label]) => (
  <Drawer key={side} side={side}>
    <DrawerTrigger render={<Button tone="secondary" />}>
      {label}
    </DrawerTrigger>
    <DrawerContent>
      <DrawerHeader>
        <DrawerTitle>通知</DrawerTitle>
        <DrawerDescription>没有新通知。收到后会显示在这里。</DrawerDescription>
        <DrawerClose />
      </DrawerHeader>
      <DrawerFooter>
        <DrawerClose render={<Button tone="ghost" />}>
          关闭
        </DrawerClose>
        <Button tone="primary">打开设置</Button>
      </DrawerFooter>
    </DrawerContent>
  </Drawer>
))}`,en:`import { Button } from "./ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  type DrawerSide,
  DrawerTitle,
  DrawerTrigger,
} from "./ui/drawer";

const sides: readonly (readonly [DrawerSide, string])[] = [
  ["right", "From the right"],
  ["left", "From the left"],
  ["bottom", "From the bottom"],
  ["top", "From the top"],
];

{sides.map(([side, label]) => (
  <Drawer key={side} side={side}>
    <DrawerTrigger render={<Button tone="secondary" />}>
      {label}
    </DrawerTrigger>
    <DrawerContent>
      <DrawerHeader>
        <DrawerTitle>Notifications</DrawerTitle>
        <DrawerDescription>Nothing new. Notifications will show up here.</DrawerDescription>
        <DrawerClose />
      </DrawerHeader>
      <DrawerFooter>
        <DrawerClose render={<Button tone="ghost" />}>
          Close
        </DrawerClose>
        <Button tone="primary">Open settings</Button>
      </DrawerFooter>
    </DrawerContent>
  </Drawer>
))}`},children:(0,O.jsx)(b,{children:i.map(([e,i])=>(0,O.jsxs)(t,{side:e,children:[(0,O.jsx)(d,{render:(0,O.jsx)(l,{tone:`secondary`}),children:i}),(0,O.jsxs)(c,{children:[(0,O.jsxs)(a,{children:[(0,O.jsx)(o,{children:n.notices}),(0,O.jsx)(u,{children:n.noNotices}),(0,O.jsx)(s,{})]}),(0,O.jsxs)(r,{children:[(0,O.jsx)(s,{render:(0,O.jsx)(l,{tone:`ghost`}),children:n.close}),(0,O.jsx)(l,{tone:`primary`,children:n.openSettings})]})]})]},e))})}),(0,O.jsx)(S,{title:n.scene,note:n.sceneNote,code:{ja:`import { Link, ListFilter, Share2 } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./ui/drawer";
import { Icon } from "./ui/icon";
import { Menu, MenuChoices, MenuContent, MenuTrigger } from "./ui/menu";

type Period = "week" | "month" | "all";

function FilterDrawer() {
  const periods: readonly { readonly value: Period; readonly label: string }[] =
    [
      { value: "week", label: "この1週間" },
      { value: "month", label: "この1か月" },
      { value: "all", label: "すべての期間" },
    ];
  const members = ["佐藤", "鈴木", "高橋", "田中"] as const;
  const [open, setOpen] = useState(false);
  const [period, setPeriod] = useState<Period>("month");
  const [chosen, setChosen] = useState<readonly string[]>(["佐藤"]);
  const toggle = (name: string) =>
    setChosen((now) =>
      now.includes(name) ? now.filter((each) => each !== name) : [...now, name],
    );
  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger
        render={
          <Button tone="secondary" leading={<Icon icon={ListFilter} />} />
        }
      >
        絞り込み
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>絞り込み</DrawerTitle>
          <DrawerDescription>一覧に表示する会議を期間と参加者で絞り込みます。</DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerBody>
          <div>
            <span className="ui-label">期間</span>
            <Menu>
              <MenuTrigger render={<Button tone="secondary" />}>
                {periods.find((each) => each.value === period)?.label}
              </MenuTrigger>
              <MenuContent align="start">
                <MenuChoices
                  label="期間"
                  value={period}
                  options={periods}
                  onChange={setPeriod}
                />
              </MenuContent>
            </Menu>
          </div>
          <div>
            <span className="ui-label">参加者</span>
            <div>
              {members.map((name) => (
                <Button
                  key={name}
                  tone={chosen.includes(name) ? "primary" : "secondary"}
                  size="small"
                  aria-pressed={chosen.includes(name)}
                  onClick={() => toggle(name)}
                >
                  {name}
                </Button>
              ))}
            </div>
          </div>
        </DrawerBody>
        <DrawerFooter>
          <Button tone="ghost" onClick={() => setChosen([])}>
            リセット
          </Button>
          <Button tone="primary" onClick={() => setOpen(false)}>
            適用する
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

<FilterDrawer />
<Drawer side="bottom">
  <DrawerTrigger
    render={<Button tone="ghost" leading={<Icon icon={Share2} />} />}
  >
    共有
  </DrawerTrigger>
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>議事録を共有</DrawerTitle>
      <DrawerDescription>リンクを知っている参加者だけが閲覧できます。</DrawerDescription>
      <DrawerClose />
    </DrawerHeader>
    <DrawerFooter>
      <DrawerClose render={<Button tone="ghost" />}>
        キャンセル
      </DrawerClose>
      <Button tone="primary" leading={<Icon icon={Link} />}>
        リンクをコピー
      </Button>
    </DrawerFooter>
  </DrawerContent>
</Drawer>`,zh:`import { Link, ListFilter, Share2 } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./ui/drawer";
import { Icon } from "./ui/icon";
import { Menu, MenuChoices, MenuContent, MenuTrigger } from "./ui/menu";

type Period = "week" | "month" | "all";

function FilterDrawer() {
  const periods: readonly { readonly value: Period; readonly label: string }[] =
    [
      { value: "week", label: "最近一周" },
      { value: "month", label: "最近一个月" },
      { value: "all", label: "全部时间" },
    ];
  const members = ["林晓雯", "陈宇", "赵一帆", "王思远"] as const;
  const [open, setOpen] = useState(false);
  const [period, setPeriod] = useState<Period>("month");
  const [chosen, setChosen] = useState<readonly string[]>(["林晓雯"]);
  const toggle = (name: string) =>
    setChosen((now) =>
      now.includes(name) ? now.filter((each) => each !== name) : [...now, name],
    );
  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger
        render={
          <Button tone="secondary" leading={<Icon icon={ListFilter} />} />
        }
      >
        筛选
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>筛选</DrawerTitle>
          <DrawerDescription>按时间范围和参会人筛选列表中的会议。</DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerBody>
          <div>
            <span className="ui-label">时间范围</span>
            <Menu>
              <MenuTrigger render={<Button tone="secondary" />}>
                {periods.find((each) => each.value === period)?.label}
              </MenuTrigger>
              <MenuContent align="start">
                <MenuChoices
                  label="时间范围"
                  value={period}
                  options={periods}
                  onChange={setPeriod}
                />
              </MenuContent>
            </Menu>
          </div>
          <div>
            <span className="ui-label">参会人</span>
            <div>
              {members.map((name) => (
                <Button
                  key={name}
                  tone={chosen.includes(name) ? "primary" : "secondary"}
                  size="small"
                  aria-pressed={chosen.includes(name)}
                  onClick={() => toggle(name)}
                >
                  {name}
                </Button>
              ))}
            </div>
          </div>
        </DrawerBody>
        <DrawerFooter>
          <Button tone="ghost" onClick={() => setChosen([])}>
            重置
          </Button>
          <Button tone="primary" onClick={() => setOpen(false)}>
            应用
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

<FilterDrawer />
<Drawer side="bottom">
  <DrawerTrigger
    render={<Button tone="ghost" leading={<Icon icon={Share2} />} />}
  >
    分享
  </DrawerTrigger>
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>分享会议纪要</DrawerTitle>
      <DrawerDescription>只有拿到链接的参会人才能查看。</DrawerDescription>
      <DrawerClose />
    </DrawerHeader>
    <DrawerFooter>
      <DrawerClose render={<Button tone="ghost" />}>
        取消
      </DrawerClose>
      <Button tone="primary" leading={<Icon icon={Link} />}>
        复制链接
      </Button>
    </DrawerFooter>
  </DrawerContent>
</Drawer>`,en:`import { Link, ListFilter, Share2 } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./ui/drawer";
import { Icon } from "./ui/icon";
import { Menu, MenuChoices, MenuContent, MenuTrigger } from "./ui/menu";

type Period = "week" | "month" | "all";

function FilterDrawer() {
  const periods: readonly { readonly value: Period; readonly label: string }[] =
    [
      { value: "week", label: "Past week" },
      { value: "month", label: "Past month" },
      { value: "all", label: "All time" },
    ];
  const members = ["Maya", "Owen", "Ines", "Theo"] as const;
  const [open, setOpen] = useState(false);
  const [period, setPeriod] = useState<Period>("month");
  const [chosen, setChosen] = useState<readonly string[]>(["Maya"]);
  const toggle = (name: string) =>
    setChosen((now) =>
      now.includes(name) ? now.filter((each) => each !== name) : [...now, name],
    );
  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger
        render={
          <Button tone="secondary" leading={<Icon icon={ListFilter} />} />
        }
      >
        Filter
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Filter</DrawerTitle>
          <DrawerDescription>Choose which meetings to list, by period and guest.</DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerBody>
          <div>
            <span className="ui-label">Period</span>
            <Menu>
              <MenuTrigger render={<Button tone="secondary" />}>
                {periods.find((each) => each.value === period)?.label}
              </MenuTrigger>
              <MenuContent align="start">
                <MenuChoices
                  label="Period"
                  value={period}
                  options={periods}
                  onChange={setPeriod}
                />
              </MenuContent>
            </Menu>
          </div>
          <div>
            <span className="ui-label">Guests</span>
            <div>
              {members.map((name) => (
                <Button
                  key={name}
                  tone={chosen.includes(name) ? "primary" : "secondary"}
                  size="small"
                  aria-pressed={chosen.includes(name)}
                  onClick={() => toggle(name)}
                >
                  {name}
                </Button>
              ))}
            </div>
          </div>
        </DrawerBody>
        <DrawerFooter>
          <Button tone="ghost" onClick={() => setChosen([])}>
            Reset
          </Button>
          <Button tone="primary" onClick={() => setOpen(false)}>
            Apply
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

<FilterDrawer />
<Drawer side="bottom">
  <DrawerTrigger
    render={<Button tone="ghost" leading={<Icon icon={Share2} />} />}
  >
    Share
  </DrawerTrigger>
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>Share the minutes</DrawerTitle>
      <DrawerDescription>Only guests with the link can read them.</DrawerDescription>
      <DrawerClose />
    </DrawerHeader>
    <DrawerFooter>
      <DrawerClose render={<Button tone="ghost" />}>
        Cancel
      </DrawerClose>
      <Button tone="primary" leading={<Icon icon={Link} />}>
        Copy link
      </Button>
    </DrawerFooter>
  </DrawerContent>
</Drawer>`},children:(0,O.jsxs)(b,{children:[(0,O.jsx)(j,{}),(0,O.jsxs)(t,{side:`bottom`,children:[(0,O.jsx)(d,{render:(0,O.jsx)(l,{tone:`ghost`,leading:(0,O.jsx)(h,{icon:w})}),children:n.share}),(0,O.jsxs)(c,{children:[(0,O.jsxs)(a,{children:[(0,O.jsx)(o,{children:n.shareMinutes}),(0,O.jsx)(u,{children:n.shareText}),(0,O.jsx)(s,{})]}),(0,O.jsxs)(r,{children:[(0,O.jsx)(s,{render:(0,O.jsx)(l,{tone:`ghost`}),children:n.cancel}),(0,O.jsx)(l,{tone:`primary`,leading:(0,O.jsx)(h,{icon:e}),children:n.copyLink})]})]})]})]})})]})}export{M as default,k as meta};