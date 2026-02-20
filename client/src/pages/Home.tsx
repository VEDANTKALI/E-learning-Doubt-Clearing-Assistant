import { useDoubts } from "@/hooks/use-doubts";
import { CreateDoubtDialog } from "@/components/CreateDoubtDialog";
import { DoubtCard } from "@/components/DoubtCard";
import { Loader2, GraduationCap, Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { motion } from "framer-motion";

export default function Home() {
  const { data: doubts, isLoading } = useDoubts();
  const [search, setSearch] = useState("");

  const filteredDoubts = doubts?.filter(d => 
    d.title.toLowerCase().includes(search.toLowerCase()) || 
    d.description.toLowerCase().includes(search.toLowerCase()) ||
    d.course.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Decorative background elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-1/4 w-1/3 h-1/3 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container max-w-4xl mx-auto px-4 py-8 relative">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div className="space-y-2">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              <div className="p-3 bg-gradient-to-br from-primary to-accent rounded-2xl shadow-lg shadow-primary/20">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold tracking-tight">
                  <span className="text-gradient">Doubt Clearing</span> Assistant
                </h1>
                <p className="text-muted-foreground font-medium">
                  AI-powered answers for your learning journey
                </p>
              </div>
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <CreateDoubtDialog />
          </motion.div>
        </div>

        {/* Search & Filter Bar */}
        <div className="sticky top-4 z-20 mb-8 bg-background/80 backdrop-blur-xl p-2 rounded-2xl border border-border/50 shadow-sm">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search doubts by topic, course, or content..."
              className="pl-12 h-12 text-lg bg-transparent border-none shadow-none focus-visible:ring-0"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-2">
              <button className="p-2 hover:bg-muted rounded-lg transition-colors text-muted-foreground">
                <Filter className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Content Area */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <Loader2 className="w-10 h-10 animate-spin text-primary" />
            <p className="text-muted-foreground animate-pulse">Loading your doubts...</p>
          </div>
        ) : filteredDoubts?.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20 px-4"
          >
            <div className="w-64 h-64 mx-auto mb-8 relative">
              <img 
                /* empty state illustration */
                src="https://images.unsplash.com/photo-1599687267812-35c05ff70ee9?auto=format&fit=crop&q=80&w=600&h=600"
                alt="No doubts found"
                className="w-full h-full object-cover rounded-full opacity-50 mix-blend-luminosity mask-image-gradient"
                style={{ maskImage: 'linear-gradient(to bottom, black, transparent)' }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <Search className="w-16 h-16 text-muted-foreground/50" />
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-2">No doubts found</h3>
            <p className="text-muted-foreground max-w-md mx-auto mb-8">
              {search 
                ? "Try adjusting your search terms to find what you're looking for."
                : "It looks like you haven't asked any questions yet. Start by creating your first doubt!"}
            </p>
            {!search && <CreateDoubtDialog />}
          </motion.div>
        ) : (
          <div className="grid gap-6 pb-20">
            {filteredDoubts?.map((doubt, i) => (
              <DoubtCard key={doubt.id} doubt={doubt} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
