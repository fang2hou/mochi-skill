import { Component, type ReactNode } from "react";

interface DemoBoundaryProps {
  readonly name: string;
  readonly children: ReactNode;
}

interface DemoBoundaryState {
  readonly message: string | undefined;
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
    if (this.state.message === undefined) return this.props.children;
    return (
      <div className="pv-broken" role="alert">
        <strong>preview/demos/{this.props.name}.tsx 无法显示</strong>
        <code>{this.state.message}</code>
      </div>
    );
  }
}
