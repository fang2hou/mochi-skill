import { Component, type ReactNode } from "react";
import { Notice } from "../../registry/ui/notice";
import { useTexts } from "./language";
import { frameTexts } from "./texts";

interface DemoBoundaryProps {
  readonly name: string;
  readonly children: ReactNode;
}

interface DemoBoundaryState {
  readonly message: string | undefined;
}

function Broken({
  name,
  message,
}: {
  readonly name: string;
  readonly message: string;
}) {
  const t = useTexts(frameTexts);
  return (
    <Notice
      tone="danger"
      title={t.broken(`preview/demos/${name}.tsx`)}
      data-broken=""
    >
      {message}
    </Notice>
  );
}

export class DemoBoundary extends Component<
  DemoBoundaryProps,
  DemoBoundaryState
> {
  override state: DemoBoundaryState = { message: undefined };

  static getDerivedStateFromError(error: unknown): DemoBoundaryState {
    return { message: error instanceof Error ? error.message : String(error) };
  }

  override render() {
    const { message } = this.state;
    return message === undefined ? (
      this.props.children
    ) : (
      <Broken name={this.props.name} message={message} />
    );
  }
}
