import { motion, AnimatePresence } from "framer-motion";
import { formatDistanceToNow } from "date-fns";
import { type Doubt } from "@shared/schema";
import { CheckCircle2, Circle, Clock, Bot, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

interface DoubtCardProps {
  doubt: Doubt;
  index: number;
}

export function DoubtCard({ doubt, index }: DoubtCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Card className="overflow-hidden border-border/50 shadow-sm hover:shadow-md transition-shadow duration-300 bg-card/50 backdrop-blur-sm">
        <div className="p-6 space-y-4">
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 rounded-md">
                  {doubt.course}
                </Badge>
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {formatDistanceToNow(new Date(doubt.createdAt), { addSuffix: true })}
                </span>
              </div>
              <h3 className="text-lg font-bold text-foreground leading-tight">
                {doubt.title}
              </h3>
            </div>
            {doubt.isResolved ? (
              <div className="flex items-center gap-1.5 text-green-600 bg-green-500/10 px-3 py-1 rounded-full text-xs font-medium border border-green-500/20">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Resolved</span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 text-amber-600 bg-amber-500/10 px-3 py-1 rounded-full text-xs font-medium border border-amber-500/20">
                <Circle className="w-3.5 h-3.5" />
                <span>Pending</span>
              </div>
            )}
          </div>

          {/* User Question */}
          <div className="bg-secondary/30 rounded-2xl p-4 flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-foreground/5 flex items-center justify-center">
              <User className="w-4 h-4 text-muted-foreground" />
            </div>
            <div className="space-y-1 flex-1">
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider text-[10px]">
                Student Question
              </p>
              <p className="text-foreground/90 text-sm leading-relaxed">
                {doubt.description}
              </p>
            </div>
          </div>

          {/* AI Answer */}
          <AnimatePresence mode="wait">
            {doubt.answer ? (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="bg-primary/5 border border-primary/10 rounded-2xl p-4 flex gap-4 relative overflow-hidden"
              >
                {/* Decorative glow */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20 z-10">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="space-y-1 flex-1 z-10">
                  <p className="text-sm font-medium text-primary uppercase tracking-wider text-[10px]">
                    AI Assistant Answer
                  </p>
                  <div className="text-foreground/90 text-sm leading-relaxed prose prose-sm max-w-none prose-p:my-1 prose-ul:my-1">
                    {doubt.answer}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center justify-center gap-2 p-4 text-sm text-muted-foreground italic bg-muted/20 rounded-xl border border-dashed border-border"
              >
                <Loader2 className="w-4 h-4 animate-spin text-primary" />
                AI is analyzing and generating a response...
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Card>
    </motion.div>
  );
}
