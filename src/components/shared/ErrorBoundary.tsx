"use client";

import React, { Component, ErrorInfo, ReactNode } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[400px] flex flex-col items-center justify-center p-8 text-center bg-zinc-950/50 rounded-2xl border border-white/5">
          <div className="p-4 rounded-full bg-red-500/10 text-red-500 mb-6">
            <AlertCircle className="w-10 h-10" />
          </div>
          <h2 className="text-xl font-bold mb-2">Something went wrong</h2>
          <p className="text-zinc-500 text-sm max-w-xs mb-8">
            An unexpected error occurred in this section. Our team has been notified.
          </p>
          <Button 
            onClick={() => this.setState({ hasError: false })}
            className="bg-white text-black hover:bg-zinc-200"
          >
            <RefreshCw className="w-4 h-4 mr-2" /> Try again
          </Button>
        </div>
      );
    }

    return this.props.children;
  }
}
