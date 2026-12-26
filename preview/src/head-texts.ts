import type { Texts } from "./language";

interface HeadTexts {
  readonly title: string;
  readonly description: string;
}

export const headTexts: Texts<HeadTexts> = {
  ja: {
    title: "mochi React コンポーネント",
    description:
      "Base UI と素の CSS でつくった、もっちり心地いい React 19 のコンポーネント集です。shadcn CLI でソースコードごとプロジェクトに入るので、自由に手を加えられます。",
  },
  zh: {
    title: "mochi React 组件库",
    description:
      "手感软糯的 React 19 组件库，基于 Base UI 和纯 CSS。通过 shadcn CLI 把源码装进你的项目，想怎么改都可以。",
  },
  en: {
    title: "mochi React components",
    description:
      "React 19 components with a soft touch, on Base UI with plain CSS. The shadcn CLI puts their source into your project, and it is yours to change.",
  },
};
