import React from "react";

interface Props {
  children: React.ReactNode;
  resetKey?: string;
}
interface State {
  hasError: boolean;
}

/** Keeps the site usable if edited content makes a page crash. */
export class PageErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidUpdate(prev: Props) {
    if (prev.resetKey !== this.props.resetKey && this.state.hasError) this.setState({ hasError: false });
  }
  componentDidCatch(err: unknown) {
    console.error("Page crashed:", err);
  }
  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <section className="py-28 text-center px-4">
        <h1 className="text-2xl font-black mb-2">This page could not be displayed</h1>
        <p className="text-sm opacity-70 mb-6 max-w-md mx-auto">
          Some edited content is probably incomplete. Super Admins can fix it in the admin panel (restore a backup or reset the
          collection).
        </p>
        <div className="flex gap-3 justify-center">
          <button type="button" onClick={() => window.location.reload()} className="px-5 py-2.5 rounded-xl bg-blue-700 text-white font-bold">
            Reload
          </button>
          <a href="/admin" className="px-5 py-2.5 rounded-xl border border-slate-400 font-bold">
            Open Admin Panel
          </a>
        </div>
      </section>
    );
  }
}

export default PageErrorBoundary;
