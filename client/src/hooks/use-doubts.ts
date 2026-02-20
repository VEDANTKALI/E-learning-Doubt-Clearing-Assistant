import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type DoubtInput } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useDoubts() {
  return useQuery({
    queryKey: [api.doubts.list.path],
    queryFn: async () => {
      const res = await fetch(api.doubts.list.path);
      if (!res.ok) throw new Error("Failed to fetch doubts");
      return api.doubts.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateDoubt() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: DoubtInput) => {
      const res = await fetch(api.doubts.create.path, {
        method: api.doubts.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.doubts.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to submit doubt");
      }

      return api.doubts.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.doubts.list.path] });
      toast({
        title: "Doubt Submitted",
        description: "AI is analyzing your question...",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
