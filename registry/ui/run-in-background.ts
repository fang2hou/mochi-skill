import { reportError } from "./error-reports";

export function runInBackground(task: () => Promise<unknown>): void {
  task().catch((error: unknown) => {
    console.error(error);
    reportError("background", error);
  });
}
