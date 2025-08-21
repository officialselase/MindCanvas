import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/api";
import type { Story } from "@shared/schema";

export function useStory(jobId: string) {
  return useQuery<Story>({
    queryKey: ['/api/stories', jobId],
    enabled: !!jobId,
  });
}

export function useCreateStory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append('drawing', file);
      
      const response = await apiRequest('POST', '/api/stories', formData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/stories'] });
    },
  });
}

export function useAllStories() {
  return useQuery<Story[]>({
    queryKey: ['/api/stories'],
  });
}
