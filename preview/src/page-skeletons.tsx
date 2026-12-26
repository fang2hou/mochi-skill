import { Sidebar } from "../../registry/ui/sidebar";
import { SkeletonGroup, SkeletonShape } from "../../registry/ui/skeleton-shape";
import { Skeleton } from "../../registry/ui/skeleton";
import { Wide } from "./demo";
import "./example.css";
import "./page-skeletons.css";

export function SamplesSkeleton() {
  return (
    <SkeletonGroup className="pv-page">
      {[132, 176, 112].map((width, section) => (
        <div key={width} className="pv-section">
          <div className="pv-section__head">
            <Skeleton width={width} height={14} line={28} />
            {section === 0 && <Skeleton width="min(100%, 380px)" line={20} />}
          </div>
          <div className="pv-section__body">
            {[0, 1].map((row) => (
              <div key={row} className="pv-row">
                <div className="pv-row__label">
                  <Skeleton width={64} line={20} />
                </div>
                <div className="pv-row__items">
                  {[104, 128, 88].map((button) => (
                    <Skeleton
                      key={button}
                      width={button}
                      height={36}
                      radius="button"
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </SkeletonGroup>
  );
}

export function ExamplesSkeleton() {
  return (
    <SkeletonGroup className="pv-page">
      <div className="pv-examples">
        <div className="pv-places">
          <div className="pv-places__label">
            <Skeleton width={72} line={20} />
          </div>
          <div className="pv-examples-skeleton__places">
            {[56, 72, 48, 80, 64].map((width) => (
              <Skeleton key={width} width={width} line={20} />
            ))}
          </div>
        </div>
        <div className="pv-examples__list">
          {[132, 176, 112].map((width) => (
            <div key={width} className="pv-example">
              <Skeleton width={width} height={14} line={28} />
              <div className="pv-example__frame ui-lined">
                <div className="pv-example__stage">
                  <Skeleton width={128} height={36} radius="button" />
                </div>
                <div className="pv-example__code">
                  <div className="pv-example__bar">
                    <Skeleton width={96} line={20} />
                  </div>
                  <div className="pv-examples-skeleton__lines">
                    {["48%", "36%", "56%", "64%", "40%", "28%"].map((line) => (
                      <Skeleton key={line} width={line} line={20} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SkeletonGroup>
  );
}

export const propsColumns = ["26%", "auto", "22%"] as const;

export function PropsSkeleton() {
  return (
    <SkeletonGroup className="pv-page">
      {[7, 4].map((rows) => (
        <div key={rows} className="pv-part">
          <div className="pv-part__head">
            <Skeleton width={148} height={14} line={28} />
          </div>
          <Wide>
            <SkeletonShape shape="table" count={rows} columns={propsColumns} />
          </Wide>
        </div>
      ))}
    </SkeletonGroup>
  );
}

export function TileSkeleton() {
  return (
    <div className="pv-tile-skeleton">
      <SkeletonShape shape="text" />
      <Skeleton width={132} height={36} radius="button" />
    </div>
  );
}

export function SceneSkeleton() {
  return (
    <div className="pv-scene-skeleton">
      <Skeleton width="44%" height={36} radius="button" />
    </div>
  );
}

const asked = "min(52%, 320px)";

export function ChatSkeleton() {
  return (
    <SkeletonGroup className="pv-below">
      <Sidebar>
        <div className="pv-chat-skeleton__list">
          <Skeleton height={36} radius="button" />
          {[72, 58, 80, 64, 76, 54, 68].map((width) => (
            <Skeleton key={width} width={`${width}%`} height={12} line={32} />
          ))}
        </div>
      </Sidebar>
      <div className="pv-sheet">
        <div className="pv-talk">
          <div className="pv-talk__head">
            <Skeleton width={180} height={14} line={24} />
          </div>
          <div className="pv-chat-skeleton__thread">
            {[4, 3].map((lines) => (
              <div key={lines} className="pv-chat-skeleton__turn">
                <Skeleton
                  className="pv-chat-skeleton__asked"
                  width={asked}
                  height={40}
                  radius="button"
                />
                <SkeletonShape shape="text" count={lines} />
              </div>
            ))}
          </div>
          <div className="pv-chat-skeleton__foot">
            <Skeleton height={92} radius="button" />
          </div>
        </div>
      </div>
    </SkeletonGroup>
  );
}
