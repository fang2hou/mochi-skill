import { Card, CardHeader } from "../../registry/ui/card";
import { Skeleton } from "../../registry/ui/skeleton";
import { SkeletonShape } from "../../registry/ui/skeleton-shape";
import { Scene } from "../src/scene";
import "./skeleton-shape.css";

export default function SkeletonShapeScene() {
  return (
    <Scene name="skeleton-shape" ground="desk">
      <Card render={<div />}>
        <CardHeader render={<div />}>
          <Skeleton width={112} height={16} />
        </CardHeader>
        <SkeletonShape
          shape="chart"
          count={7}
          style={{ height: "var(--chart)" }}
        />
      </Card>
    </Scene>
  );
}
