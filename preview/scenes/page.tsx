import { Page, PageBody, PageColumn } from "../../registry/ui/page";
import { Surface } from "../../registry/ui/surface";
import { Scene, useBeats } from "../src/scene";
import "./page.css";

export default function PageScene() {
  const beat = useBeats(1100);
  return (
    <Scene name="page" beat={beat} ground="sunken">
      <Page className="pv-window">
        <div className="pv-window__head">
          <i />
          <i />
        </div>
        <PageBody columns="64px minmax(0, 1fr)" render={<div />}>
          <PageColumn>
            <i />
            <i />
            <i />
          </PageColumn>
          <PageColumn>
            <Surface radius="control" />
            <Surface radius="control" />
            <Surface radius="control" />
          </PageColumn>
        </PageBody>
      </Page>
    </Scene>
  );
}
