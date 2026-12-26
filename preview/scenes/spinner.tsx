import { Spinner } from "../../registry/ui/spinner";
import { Scene } from "../src/scene";
import "./spinner.css";

export default function SpinnerScene() {
  return (
    <Scene name="spinner" ground="sunken">
      <Spinner />
    </Scene>
  );
}
