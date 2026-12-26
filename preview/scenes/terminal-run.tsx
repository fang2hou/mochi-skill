import { CodeCommand } from "../../registry/ui/code-block";
import { Scene, useBeats } from "../src/scene";
import "../../registry/ui/terminal-run.css";
import "./terminal-run.css";

export default function TerminalRunScene() {
  const beat = useBeats(400, 360, 360);
  const printed = beat === 0 ? 3 : beat - 1;
  const shown = (line: number) => (line < printed ? "" : undefined);
  return (
    <Scene name="terminal-run" beat={beat}>
      <div className="ui-terminal ui-lined pv-terminal">
        <CodeCommand command="npm test" className="ui-terminal__command" />
        <pre className="ui-terminal__output">
          <span data-line data-shown={shown(0)}>
            prices ok
          </span>
          <span data-line data-shown={shown(1)}>
            dates ok
          </span>
          <strong data-line data-shown={shown(2)}>
            24 passed
          </strong>
        </pre>
      </div>
    </Scene>
  );
}
