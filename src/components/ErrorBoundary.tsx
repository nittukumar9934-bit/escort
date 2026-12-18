import React from 'react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  State
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || 'An unexpected rendering error occurred.',
    };
  }

  override render() {
    if (this.state.hasError) {
      let parsedMsg = this.state.message;
      try {
        const parsed = JSON.parse(this.state.message);
        if (parsed && typeof parsed.error === 'string') {
          parsedMsg = `${parsed.error} (${parsed.operationType || 'operation'} on ${parsed.path || 'database'})`;
        }
      } catch {
        // plain text error message
      }

      return (
        <div className="min-h-screen bg-[#FAF9F7] text-[#141312] flex items-center justify-center px-6 py-12">
          <div className="max-w-lg w-full bg-white border border-[#E6E2DC] p-8 space-y-5">
            <p className="text-xs tracking-wide text-[#736D66]">Application Notice</p>
            <h1 className="text-3xl font-medium tracking-tight">
              We encountered a temporary issue
            </h1>
            <p className="text-sm text-[#57524C] leading-relaxed break-words">
              {parsedMsg}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 text-sm font-medium bg-[#141312] text-[#FAF9F7] hover:bg-[#2A2826] transition-colors cursor-pointer"
            >
              Reload Studio
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
