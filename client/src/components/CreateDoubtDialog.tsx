import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertDoubtSchema } from "@shared/schema";
import { type DoubtInput } from "@shared/routes";
import { useCreateDoubt } from "@/hooks/use-doubts";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Plus, Sparkles, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export function CreateDoubtDialog() {
  const [open, setOpen] = useState(false);
  const createDoubt = useCreateDoubt();

  const form = useForm<DoubtInput>({
    resolver: zodResolver(insertDoubtSchema),
    defaultValues: {
      course: "",
      title: "",
      description: "",
    },
  });

  async function onSubmit(data: DoubtInput) {
    try {
      await createDoubt.mutateAsync(data);
      setOpen(false);
      form.reset();
    } catch (error) {
      // Error handled by hook
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size="lg"
          className="rounded-full shadow-lg hover:shadow-primary/25 hover:scale-105 transition-all duration-300 bg-gradient-to-r from-primary to-accent border-0"
        >
          <Plus className="w-5 h-5 mr-2" />
          Ask a Doubt
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] border-none shadow-2xl bg-card/95 backdrop-blur-xl">
        <DialogHeader>
          <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
            <Sparkles className="w-6 h-6 text-primary animate-pulse" />
          </div>
          <DialogTitle className="text-2xl text-center font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
            Ask the AI Assistant
          </DialogTitle>
          <DialogDescription className="text-center text-muted-foreground">
            Get instant, context-aware answers for your course queries.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 mt-4">
            <FormField
              control={form.control}
              name="course"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-semibold text-foreground/80">Course Name</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g. Advanced React Patterns"
                      className="bg-background/50 border-border/50 focus:border-primary focus:ring-primary/20 h-11 rounded-xl"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-semibold text-foreground/80">Question Title</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="What is hydration mismatch?"
                      className="bg-background/50 border-border/50 focus:border-primary focus:ring-primary/20 h-11 rounded-xl"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-semibold text-foreground/80">
                    Detailed Description
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Explain your doubt in detail..."
                      className="resize-none min-h-[120px] bg-background/50 border-border/50 focus:border-primary focus:ring-primary/20 rounded-xl"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end gap-3 pt-2">
              <Button
                type="button"
                variant="ghost"
                onClick={() => setOpen(false)}
                className="rounded-xl hover:bg-muted"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={createDoubt.isPending}
                className="rounded-xl bg-primary hover:bg-primary/90 min-w-[120px]"
              >
                {createDoubt.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Asking...
                  </>
                ) : (
                  "Submit Doubt"
                )}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
