// Centralized application configuration
// Fill in these values later as needed

export const appConfig = {
  supabase: {
    url: 'https://wunmithobpuqtcwxezdu.supabase.co',
    anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind1bm1pdGhvYnB1cXRjd3hlemR1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA5NjAxMDksImV4cCI6MjA3NjUzNjEwOX0.mWMDMH_j8-GtWcY-YIZmIPVFkxwYqq8TEHmJ-VMj1hg',
    functions: {
      githubApi: 'github-api',
      geminiAssistant: 'gemini-code-assistant',
    },
  },
  github: {
    // Optional: default owner/repo to test with
    defaultRepositoryUrl: '',
  },
  analysis: {
    // Depth controls for repositoryAnalyzer
    maxDirectoryDepth: 3,
  },
};

export type AppConfig = typeof appConfig;


