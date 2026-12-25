import {
  Blocks,
  Gauge,
  MessagesSquare,
  Monitor,
  Moon,
  Palette,
  SlidersHorizontal,
  Sun,
} from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Badge } from "../../registry/ui/badge";
import { IconButton } from "../../registry/ui/button";
import { Exchange } from "../../registry/ui/exchange";
import { Icon } from "../../registry/ui/icon";
import { useLazyCode } from "../../registry/ui/lazy-code";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../../registry/ui/popover";
import { pressClass } from "../../registry/ui/press";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarNone,
  SidebarProvider,
  SidebarSearch,
  SidebarTrigger,
  useSidebar,
} from "../../registry/ui/sidebar";
import { demos, findDemos, groupNames, groups, type Demo } from "./demos";
import { headTexts } from "./head-texts";
import {
  languageNames,
  languages,
  useLanguage,
  useLanguageChoice,
  useTexts,
} from "./language";
import { loadsAhead, loadWhenIdle, nothingToLoad } from "./loading";
import { Mark, Wordmark } from "./mark";
import { OpeningPage } from "./opening-page";
import { pageCode } from "./page-code";
import { ChatSkeleton } from "./page-skeletons";
import { PartPage, PartSkeleton, propsCode, viewOf } from "./part-page";
import { useRoute, useShownRoute } from "./route";
import { setSide, sides, useSide } from "./side";
import { setSpeed, useSpeed } from "./speed";
import { frameTexts } from "./texts";
import { TokensPage } from "./tokens-page";

const chatCode = pageCode(() => import("./chat-page"));

function Navigation() {
  const [route] = useRoute().split("/");
  const current = demos.find((demo) => demo.name === route);
  const t = useTexts(frameTexts);
  const language = useLanguage();
  const [word, setWord] = useState("");
  const field = useRef<HTMLDivElement>(null);
  const shown = findDemos(word);
  const searching = word.trim() !== "";
  const { setOpen } = useSidebar();

  useEffect(() => {
    const focusField = (event: KeyboardEvent) => {
      const typing =
        event.target instanceof HTMLElement &&
        event.target.closest("input, textarea, select, [contenteditable]") !==
          null;
      if (event.key !== "/" || typing || event.isComposing) return;
      event.preventDefault();
      field.current?.querySelector("input")?.focus();
    };
    addEventListener("keydown", focusField);
    return () => removeEventListener("keydown", focusField);
  }, []);

  const linkTo = (demo: Demo) => (
    <SidebarItem
      key={demo.name}
      href={`#/${demo.name}`}
      current={demo === current}
      trailing={<code>{demo.name}</code>}
      {...loadsAhead(demo.code)}
    >
      {demo.title[language]}
    </SidebarItem>
  );

  return (
    <Sidebar className="pv-nav" label={t.navigation}>
      <SidebarSearch
        ref={field}
        label={t.search}
        value={word}
        onValueChange={setWord}
        onKeyDown={(event) => {
          const [first] = shown;
          if (
            event.key !== "Enter" ||
            event.nativeEvent.isComposing ||
            first === undefined
          )
            return;
          location.hash = `#/${first.name}`;
          setOpen(false);
        }}
      />
      <SidebarContent>
        {searching ? (
          <SidebarGroup>
            {shown.map(linkTo)}
            {shown.length === 0 ? (
              <SidebarNone>{t.nothingFound(word.trim())}</SidebarNone>
            ) : null}
          </SidebarGroup>
        ) : (
          <>
            <SidebarGroup>
              <SidebarItem
                href="#/"
                icon={Blocks}
                current={
                  current === undefined &&
                  route !== "tokens" &&
                  route !== "chat"
                }
              >
                {t.overview}
              </SidebarItem>
              <SidebarItem
                href="#/tokens"
                icon={Palette}
                current={route === "tokens"}
              >
                {t.tokens}
              </SidebarItem>
              <SidebarItem
                href="#/chat"
                icon={MessagesSquare}
                trailing={<Badge size="row">{t.example}</Badge>}
                current={route === "chat"}
                {...loadsAhead(chatCode)}
              >
                {t.chat}
              </SidebarItem>
            </SidebarGroup>
            {groups.map((group) => (
              <SidebarGroup key={group} heading={groupNames[language][group]}>
                {shown.filter((demo) => demo.group === group).map(linkTo)}
              </SidebarGroup>
            ))}
          </>
        )}
      </SidebarContent>
    </Sidebar>
  );
}

const speeds = [
  { value: "1", label: "1x" },
  { value: "0.25", label: "0.25x" },
] as const;

const sideIcons = { system: Monitor, light: Sun, dark: Moon } as const;

interface SideControlProps {
  readonly touch?: boolean;
}

function SideControl({ touch = false }: SideControlProps) {
  const t = useTexts(frameTexts);
  const names = { system: t.followSystem, light: t.light, dark: t.dark };
  return (
    <SegmentedControl
      label={t.side}
      size={touch ? "large" : "compact"}
      fill={touch}
      iconOnly={!touch}
      options={sides.map((side) => ({
        value: side,
        label: names[side],
        icon: sideIcons[side],
      }))}
      value={useSide()}
      onValueChange={setSide}
    />
  );
}

const languageOptions = languages.map((each) => ({
  value: each,
  label: languageNames[each],
}));

function Settings() {
  const t = useTexts(frameTexts);
  const { chosen, choose } = useLanguageChoice();
  const speed = useSpeed();
  return (
    <Popover>
      <PopoverTrigger
        render={
          <IconButton
            className="pv-head__settings"
            label={t.settings}
            tone="plain"
            tooltipAlign="end"
          >
            <Icon icon={SlidersHorizontal} size={20} />
          </IconButton>
        }
      />
      <PopoverContent padded align="end" className="pv-settings">
        <div className="pv-settings__row">
          <span className="ui-label">{t.language}</span>
          <SegmentedControl
            label={t.language}
            size="large"
            fill
            options={languageOptions}
            value={chosen}
            onValueChange={choose}
          />
        </div>
        <div className="pv-settings__row">
          <span className="ui-label">{t.side}</span>
          <SideControl touch />
        </div>
        <div className="pv-settings__row">
          <span className="ui-label">{t.speed}</span>
          <SegmentedControl
            label={t.speed}
            size="large"
            fill
            options={speeds}
            value={speed}
            onValueChange={setSpeed}
          />
        </div>
      </PopoverContent>
    </Popover>
  );
}

interface HeadProps {
  // The button that opens the navigation where the page is too narrow for it.
  readonly navigation?: ReactNode;
}

function Head({ navigation }: HeadProps) {
  const t = useTexts(frameTexts);
  const { chosen, choose } = useLanguageChoice();
  const speed = useSpeed();
  return (
    <header className="pv-head">
      <div className="pv-head__start">
        {navigation === undefined ? null : (
          <div className="pv-head__navigation">{navigation}</div>
        )}
        <a className={`pv-brand ${pressClass}`} href="#/">
          <Mark size={28} />
          <Wordmark />
        </a>
      </div>
      <div className="pv-head__tools">
        <div className="pv-head__speed" title={t.speed}>
          <Icon icon={Gauge} size={16} />
          <SegmentedControl
            label={t.speed}
            size="compact"
            options={speeds}
            value={speed}
            onValueChange={setSpeed}
          />
        </div>
        <SideControl />
        <SegmentedControl
          label={t.language}
          size="compact"
          options={languageOptions}
          value={chosen}
          onValueChange={choose}
        />
      </div>
      <Settings />
    </header>
  );
}

export function App() {
  const route = useShownRoute();
  const language = useLanguage();
  const [name, view] = route.split("/");
  const current = demos.find((demo) => demo.name === name);
  const partView = viewOf(view);
  const chats = name === "chat";
  const ChatPage = useLazyCode(chats ? chatCode : nothingToLoad);
  const Samples = useLazyCode(current?.code ?? nothingToLoad);
  useEffect(() => loadWhenIdle([propsCode, chatCode]), []);
  useEffect(() => {
    const { title, description } = headTexts[language];
    document.title = title;
    document
      .querySelector("meta[name=description]")
      ?.setAttribute("content", description);
  }, [language]);
  return (
    <SidebarProvider>
      <div className="pv-frame">
        <Head navigation={<SidebarTrigger />} />
        <Exchange
          value={chats}
          loading={ChatPage === undefined}
          skeleton={<ChatSkeleton />}
          className="pv-frame__body"
        >
          <div className="pv-below">
            {ChatPage ? (
              <ChatPage key={language} />
            ) : (
              <>
                <Navigation />
                <main className="pv-sheet">
                  <Exchange
                    value={current?.name ?? (name === "tokens" ? name : "")}
                    loading={Samples === undefined}
                    skeleton={
                      current && <PartSkeleton demo={current} view={partView} />
                    }
                    className="pv-fill"
                  >
                    {current && Samples ? (
                      <PartPage
                        demo={current}
                        Samples={Samples}
                        view={partView}
                      />
                    ) : name === "tokens" ? (
                      <TokensPage />
                    ) : (
                      <OpeningPage />
                    )}
                  </Exchange>
                </main>
              </>
            )}
          </div>
        </Exchange>
      </div>
    </SidebarProvider>
  );
}
