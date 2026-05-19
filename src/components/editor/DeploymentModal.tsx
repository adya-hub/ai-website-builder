"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { 
  Rocket, 
  ExternalLink, 
  CheckCircle2, 
  Globe, 
  ShieldCheck, 
  Zap,
  Loader2,
  Copy,
  AlertCircle
} from "lucide-react";
import { useEditor } from "@/context/EditorContext";
import { deployToCloud, checkDeploymentStatus } from "@/actions/deploy";
import { Badge } from "@/components/ui/badge";

export const DeploymentModal = ({ children }: { children: React.ReactNode }) => {
  const { activeResult } = useEditor();
  const [status, setStatus] = useState<'idle' | 'deploying' | 'success' | 'error'>('idle');
  const [deploymentData, setDeploymentData] = useState<any>(null);
  const [errorMessage, setErrorMessage] = useState("");

  const handleDeploy = async () => {
    setStatus('deploying');
    try {
      // Prepare virtual files for Vercel
      const files = [
        { file: 'src/app/page.tsx', data: activeResult.jsx },
        { file: 'package.json', data: JSON.stringify({ dependencies: { "next": "latest", "react": "latest" } }) }
      ];

      const deployment = await deployToCloud("mock-project-id", files);
      setDeploymentData(deployment);
      
      // Poll for status
      const interval = setInterval(async () => {
        const currentStatus = await checkDeploymentStatus(deployment.id);
        if (currentStatus.readyState === 'READY') {
          setStatus('success');
          setDeploymentData(currentStatus);
          clearInterval(interval);
        } else if (currentStatus.readyState === 'ERROR') {
          setStatus('error');
          setErrorMessage("Build failed on Vercel.");
          clearInterval(interval);
        }
      }, 3000);

    } catch (error: any) {
      setStatus('error');
      setErrorMessage(error.message);
    }
  };

  return (
    <Dialog onOpenChange={(open) => !open && setStatus('idle')}>
      <DialogTrigger render={children}>
        {/* The child is passed via render prop for correct composition */}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] bg-zinc-950 border-white/10 text-white p-0 overflow-hidden">
        <div className="p-6">
          <DialogHeader>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                <Rocket className="w-5 h-5" />
              </div>
              <div>
                <DialogTitle className="text-xl">Cloud Deployment</DialogTitle>
                <DialogDescription className="text-zinc-500 text-xs">
                  Publishing via Vercel & AWS S3 Infrastructure.
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          {status === 'idle' && (
            <div className="space-y-6 mt-4">
              <div className="p-4 rounded-2xl bg-zinc-900 border border-white/5 hover:border-indigo-500/50 transition-all cursor-pointer group" onClick={handleDeploy}>
                <div className="flex items-center justify-between mb-4">
                  <Globe className="w-6 h-6 text-indigo-400" />
                  <Badge variant="outline" className="text-[10px] uppercase tracking-widest border-indigo-500/20 text-indigo-400">Recommended</Badge>
                </div>
                <h4 className="text-sm font-bold mb-1">Vercel Edge Network</h4>
                <p className="text-xs text-zinc-500">Global deployment with automatic SSL, custom domains, and edge caching.</p>
              </div>

              <div className="p-4 rounded-xl bg-zinc-900/50 border border-white/5 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[11px] font-medium">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> SSL / HTTPS
                  </div>
                  <span className="text-[10px] text-zinc-600 uppercase font-bold tracking-widest">Active</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[11px] font-medium">
                    <Zap className="w-3.5 h-3.5 text-yellow-500" /> Edge Optimized
                  </div>
                  <span className="text-[10px] text-zinc-600 uppercase font-bold tracking-widest">Global</span>
                </div>
              </div>
            </div>
          )}

          {status === 'deploying' && (
            <div className="py-12 flex flex-col items-center justify-center space-y-6">
              <Loader2 className="w-12 h-12 text-indigo-500 animate-spin" />
              <div className="text-center">
                <h4 className="text-sm font-semibold mb-1">Building on Cloud...</h4>
                <p className="text-xs text-zinc-500">Provisioning S3 storage and triggering Vercel build.</p>
              </div>
              <div className="w-full max-w-xs space-y-2">
                <div className="flex items-center justify-between text-[10px] text-zinc-500 font-mono">
                  <span>Uploading artifacts</span>
                  <span className="text-emerald-500">Done</span>
                </div>
                <div className="flex items-center justify-between text-[10px] text-zinc-500 font-mono">
                  <span>Vercel build</span>
                  <span className="animate-pulse">In progress...</span>
                </div>
              </div>
            </div>
          )}

          {status === 'success' && (
            <div className="mt-4 space-y-6">
              <div className="p-6 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 flex flex-col items-center text-center">
                <CheckCircle2 className="w-8 h-8 text-emerald-500 mb-4" />
                <h4 className="text-lg font-bold mb-1 text-emerald-500">Live on Production</h4>
                <p className="text-xs text-zinc-400">Your vision is now accessible globally.</p>
              </div>

              <div className="flex gap-2">
                <div className="flex-1 bg-zinc-900 border border-white/5 rounded-lg px-3 py-2 text-xs font-mono text-zinc-300 truncate">
                  {deploymentData?.url}
                </div>
                <Button size="icon" variant="outline" className="h-9 w-9 border-white/5" onClick={() => navigator.clipboard.writeText(deploymentData?.url)}>
                  <Copy className="w-4 h-4" />
                </Button>
              </div>

              <Button className="w-full bg-white text-black hover:bg-zinc-200" onClick={() => window.open(`https://${deploymentData?.url}`, '_blank')}>
                <ExternalLink className="w-4 h-4 mr-2" /> Visit Site
              </Button>
            </div>
          )}

          {status === 'error' && (
            <div className="mt-4 p-6 rounded-2xl bg-red-500/5 border border-red-500/20 flex flex-col items-center text-center">
              <AlertCircle className="w-8 h-8 text-red-500 mb-4" />
              <h4 className="text-sm font-bold text-red-500 mb-2">Deployment Failed</h4>
              <p className="text-xs text-zinc-500 mb-6">{errorMessage}</p>
              <Button variant="outline" className="border-white/10" onClick={() => setStatus('idle')}>Try Again</Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
