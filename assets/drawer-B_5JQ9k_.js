import{t as e}from"./link-B8Fm10vB.js";import{$s as t,Ac as n,Ai as r,Ci as i,Cn as a,Di as o,Ei as s,Mc as c,Nc as l,Oi as u,Ti as d,Yr as f,Zr as p,cs as m,dn as h,fn as g,ji as _,ki as v,ln as y,o as b,s as x,wi as S,xs as C}from"./index-CqoUvLsX.js";import{t as w}from"./share-2-DgMb2YAC.js";var T={name:`list-filter`,size:24,node:[[`path`,{d:`M2 5h20`,key:`1fs1ex`}],[`path`,{d:`M6 12h12`,key:`8npq4p`}],[`path`,{d:`M9 19h6`,key:`456am0`}]]};T.node;var E=n(T),D=l(c(),1),O=t(),k={title:{ja:`ドロワー`,zh:`抽屉`,en:`Drawer`},group:`overlays`,order:10},A=f({ja:{sides:`出てくる向き`,sidesNote:`縁に向かって引き戻すと閉じます。`,right:`右から`,left:`左から`,bottom:`下から`,top:`上から`,notices:`通知`,noNotices:`新しい通知はありません。届いたらここに表示されます。`,close:`閉じる`,openSettings:`設定を開く`,scene:`絞り込みと共有`,sceneNote:`横からは項目の多い画面を、下からは短い操作を出します。`,filter:`絞り込み`,filterText:`一覧に表示する会議を期間と参加者で絞り込みます。`,period:`期間`,week:`この1週間`,month:`この1か月`,all:`すべての期間`,guests:`参加者`,sato:`佐藤`,suzuki:`鈴木`,takahashi:`高橋`,tanaka:`田中`,reset:`リセット`,apply:`適用する`,share:`共有`,shareMinutes:`議事録を共有`,shareText:`リンクを知っている参加者だけが閲覧できます。`,cancel:`キャンセル`,copyLink:`リンクをコピー`},zh:{sides:`方向`,sidesNote:`拖回边缘即可关闭。`,right:`从右侧`,left:`从左侧`,bottom:`从底部`,top:`从顶部`,notices:`通知`,noNotices:`没有新通知。收到后会显示在这里。`,close:`关闭`,openSettings:`打开设置`,scene:`筛选与分享`,sceneNote:`内容多的从侧边打开，简短的操作从底部打开。`,filter:`筛选`,filterText:`按时间范围和参会人筛选列表中的会议。`,period:`时间范围`,week:`最近一周`,month:`最近一个月`,all:`全部时间`,guests:`参会人`,sato:`林晓雯`,suzuki:`陈宇`,takahashi:`赵一帆`,tanaka:`王思远`,reset:`重置`,apply:`应用`,share:`分享`,shareMinutes:`分享会议纪要`,shareText:`只有拿到链接的参会人才能查看。`,cancel:`取消`,copyLink:`复制链接`},en:{sides:`Side`,sidesNote:`Drag it back to its edge to close it.`,right:`From the right`,left:`From the left`,bottom:`From the bottom`,top:`From the top`,notices:`Notifications`,noNotices:`Nothing new. Notifications will show up here.`,close:`Close`,openSettings:`Open settings`,scene:`Filtering and sharing`,sceneNote:`From the side for a longer form, from the bottom for a short action.`,filter:`Filter`,filterText:`Choose which meetings to list, by period and guest.`,period:`Period`,week:`Past week`,month:`Past month`,all:`All time`,guests:`Guests`,sato:`Maya`,suzuki:`Owen`,takahashi:`Ines`,tanaka:`Theo`,reset:`Reset`,apply:`Apply`,share:`Share`,shareMinutes:`Share the minutes`,shareText:`Only guests with the link can read them.`,cancel:`Cancel`,copyLink:`Copy link`}});function j(){let e=p(A),t=[{value:`week`,label:e.week},{value:`month`,label:e.month},{value:`all`,label:e.all}],n=[e.sato,e.suzuki,e.takahashi,e.tanaka],[c,l]=(0,D.useState)(!1),[f,b]=(0,D.useState)(`month`),[x,w]=(0,D.useState)([e.sato]),T=e=>w(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e]);return(0,O.jsxs)(i,{open:c,onOpenChange:l,children:[(0,O.jsx)(_,{render:(0,O.jsx)(C,{tone:`secondary`,leading:(0,O.jsx)(m,{icon:E})}),children:e.filter}),(0,O.jsxs)(s,{children:[(0,O.jsxs)(v,{children:[(0,O.jsx)(r,{children:e.filter}),(0,O.jsx)(o,{children:e.filterText}),(0,O.jsx)(d,{})]}),(0,O.jsxs)(S,{className:`pv-drawer-fields`,children:[(0,O.jsxs)(`div`,{className:`pv-drawer-field`,children:[(0,O.jsx)(`span`,{className:`ui-label`,children:e.period}),(0,O.jsxs)(y,{children:[(0,O.jsx)(a,{render:(0,O.jsx)(C,{tone:`secondary`}),children:t.find(e=>e.value===f)?.label}),(0,O.jsx)(g,{align:`start`,children:(0,O.jsx)(h,{label:e.period,value:f,options:t,onChange:b})})]})]}),(0,O.jsxs)(`div`,{className:`pv-drawer-field`,children:[(0,O.jsx)(`span`,{className:`ui-label`,children:e.guests}),(0,O.jsx)(`div`,{className:`pv-drawer-members`,children:n.map(e=>(0,O.jsx)(C,{tone:x.includes(e)?`primary`:`secondary`,size:`small`,"aria-pressed":x.includes(e),onClick:()=>T(e),children:e},e))})]})]}),(0,O.jsxs)(u,{children:[(0,O.jsx)(C,{tone:`ghost`,onClick:()=>w([]),children:e.reset}),(0,O.jsx)(C,{tone:`primary`,onClick:()=>l(!1),children:e.apply})]})]})]})}function M(){let t=p(A),n=[[`right`,t.right],[`left`,t.left],[`bottom`,t.bottom],[`top`,t.top]];return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(x,{title:t.sides,props:[`side`],note:t.sidesNote,code:{ja:`import { Button } from "./ui/button";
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
))}`},children:(0,O.jsx)(b,{children:n.map(([e,n])=>(0,O.jsxs)(i,{side:e,children:[(0,O.jsx)(_,{render:(0,O.jsx)(C,{tone:`secondary`}),children:n}),(0,O.jsxs)(s,{children:[(0,O.jsxs)(v,{children:[(0,O.jsx)(r,{children:t.notices}),(0,O.jsx)(o,{children:t.noNotices}),(0,O.jsx)(d,{})]}),(0,O.jsxs)(u,{children:[(0,O.jsx)(d,{render:(0,O.jsx)(C,{tone:`ghost`}),children:t.close}),(0,O.jsx)(C,{tone:`primary`,children:t.openSettings})]})]})]},e))})}),(0,O.jsx)(x,{title:t.scene,note:t.sceneNote,code:{ja:`import { Link, ListFilter, Share2 } from "lucide-react";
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
</Drawer>`},children:(0,O.jsxs)(b,{children:[(0,O.jsx)(j,{}),(0,O.jsxs)(i,{side:`bottom`,children:[(0,O.jsx)(_,{render:(0,O.jsx)(C,{tone:`ghost`,leading:(0,O.jsx)(m,{icon:w})}),children:t.share}),(0,O.jsxs)(s,{children:[(0,O.jsxs)(v,{children:[(0,O.jsx)(r,{children:t.shareMinutes}),(0,O.jsx)(o,{children:t.shareText}),(0,O.jsx)(d,{})]}),(0,O.jsxs)(u,{children:[(0,O.jsx)(d,{render:(0,O.jsx)(C,{tone:`ghost`}),children:t.cancel}),(0,O.jsx)(C,{tone:`primary`,leading:(0,O.jsx)(m,{icon:e}),children:t.copyLink})]})]})]})]})})]})}export{M as default,k as meta};