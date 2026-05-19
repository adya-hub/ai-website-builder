"use client";

import { useState, useEffect, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Plus, 
  Search, 
  MoreVertical, 
  ExternalLink, 
  Layout, 
  Globe, 
  Clock, 
  Zap,
  TrendingUp,
  BarChart3,
  MousePointer2
} from "lucide-react";
import Link from "next/link";
import { getProjects } from "@/actions/projects";
import { motion, AnimatePresence } from "framer-motion";

export default function DashboardPage() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    async function loadProjects() {
      const data = await getProjects();
      setProjects(data);
      setLoading(false);
    }
    loadProjects();
  }, []);

  const filteredProjects = useMemo(() => {
    return projects.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [projects, searchQuery]);

  const stats = [
    { label: "Total Projects", value: projects.length, icon: Layout, color: "text-indigo-400" },
    { label: "Live Sites", value: projects.filter(p => p.status === 'Published').length, icon: Globe, color: "text-emerald-400" },
    { label: "AI Generations", value: 124, icon: Zap, color: "text-yellow-400" },
  ];

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <header className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h1 className="text-4xl font-bold mb-2 tracking-tight">Dashboard</h1>
            <p className="text-zinc-500 text-sm">Welcome back. You have {projects.length} active projects.</p>
          </div>
          <Link href="/builder">
            <Button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl px-8 h-12 font-semibold shadow-lg shadow-indigo-500/20 transition-all active:scale-95">
              <Plus className="w-5 h-5 mr-2" /> New Project
            </Button>
          </Link>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, i) => (
            <Card key={i} className="bg-zinc-900/50 border-white/5 backdrop-blur-sm overflow-hidden group">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className={`p-3 rounded-xl bg-zinc-950 border border-white/5 ${stat.color}`}>
                    <stat.icon className="w-5 h-5" />
                  </div>
                  <BarChart3 className="w-4 h-4 text-zinc-800" />
                </div>
                <div className="mt-4">
                  <p className="text-[10px] uppercase font-bold text-zinc-500 tracking-widest">{stat.label}</p>
                  <h3 className="text-3xl font-bold mt-1 group-hover:scale-110 transition-transform origin-left duration-300">{stat.value}</h3>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Projects Section */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 flex-1 max-w-md">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
                <input 
                  type="text" 
                  placeholder="Filter projects..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-zinc-900/50 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all placeholder:text-zinc-700"
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" className="text-zinc-500 hover:text-white">Recent</Button>
              <Button variant="ghost" size="sm" className="text-zinc-500 hover:text-white">Alphabetical</Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {loading ? (
                [1, 2, 3].map((i) => (
                  <div key={i} className="h-64 bg-zinc-900 animate-pulse rounded-2xl" />
                ))
              ) : filteredProjects.length === 0 ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="col-span-full py-32 flex flex-col items-center justify-center text-center space-y-4 bg-zinc-900/30 rounded-3xl border-2 border-dashed border-white/5"
                >
                  <div className="p-4 rounded-full bg-zinc-950 text-zinc-700">
                    <MousePointer2 className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">No projects found</h3>
                    <p className="text-zinc-500 text-sm max-w-xs mx-auto mt-1">Try a different search term or create a new project from scratch.</p>
                  </div>
                  <Link href="/builder">
                    <Button variant="outline" className="border-white/10 rounded-full">Create your first site</Button>
                  </Link>
                </motion.div>
              ) : (
                filteredProjects.map((project, i) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Card className="bg-zinc-900/50 border-white/5 overflow-hidden hover:border-indigo-500/50 hover:bg-zinc-900 transition-all group rounded-2xl shadow-2xl">
                      <div className="aspect-video bg-zinc-950 flex items-center justify-center text-5xl group-hover:scale-105 transition-transform duration-700 relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                        {project.thumbnail_emoji || "🚀"}
                      </div>
                      <CardHeader className="p-5">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-base font-bold truncate pr-4">{project.name}</CardTitle>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-600 hover:text-white">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                          <Clock className="w-3 h-3 text-zinc-600" />
                          <span className="text-[10px] text-zinc-600 uppercase font-bold tracking-widest">
                            Updated {new Date(project.updated_at).toLocaleDateString()}
                          </span>
                        </div>
                      </CardHeader>
                      <CardFooter className="px-5 py-4 border-t border-white/5 flex items-center justify-between bg-zinc-950/30">
                        <Badge variant="secondary" className={`text-[9px] uppercase tracking-tighter px-2 py-0.5 rounded-md ${
                          project.status === 'Published' 
                            ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' 
                            : 'bg-zinc-800 text-zinc-400 border-white/5'
                        }`}>
                          {project.status || 'Draft'}
                        </Badge>
                        <div className="flex gap-1">
                          <Link href={`/builder?id=${project.id}`}>
                            <Button size="sm" variant="ghost" className="h-8 text-xs font-medium text-zinc-400 hover:text-white">Edit</Button>
                          </Link>
                          {project.status === 'Published' && (
                            <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-zinc-400 hover:text-white">
                              <ExternalLink className="w-3.5 h-3.5" />
                            </Button>
                          )}
                        </div>
                      </CardFooter>
                    </Card>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </section>
      </div>
    </div>
  );
}
