import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F8F7F2] text-[#072D26] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white border border-[#DCE8E3] rounded-3xl p-8 shadow-xl space-y-4">
            <h1 className="font-display text-2xl font-extrabold text-[#072D26]">
              Unable to load section
            </h1>
            <p className="text-sm text-[#4A5D58] leading-relaxed">
              Something went wrong while loading data. Please reload the page or try again.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 text-sm font-extrabold bg-[#00715D] text-white rounded-xl hover:bg-[#072D26] cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
