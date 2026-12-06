export interface LiveRepoMeta {
  name: string;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
}

export interface SyncResult {
  source: "n8n-webhook" | "github-api" | "cached";
  repoCount: number;
  syncedAt: string;
  reposByName: Record<string, LiveRepoMeta>;
  n8nUrlConfigured: string;
}

const STORAGE_KEY = "portfolio_n8n_webhook_url";
const GITHUB_USER = "PraveenKumarE1";

export function getSavedN8nWebhookUrl(): string {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && stored.trim()) return stored.trim();
  } catch {
    // Ignore storage access errors
  }
  return (import.meta.env.VITE_N8N_WEBHOOK_URL as string | undefined)?.trim() || "";
}

export function saveN8nWebhookUrl(url: string): void {
  try {
    const clean = url.trim();
    if (clean) {
      localStorage.setItem(STORAGE_KEY, clean);
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

function formatSyncTime(iso?: string): string {
  try {
    const d = iso ? new Date(iso) : new Date();
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  } catch {
    return "Just now";
  }
}

export async function syncPortfolioWithGitHubAndN8n(
  overrideWebhookUrl?: string
): Promise<SyncResult> {
  const n8nUrl = (overrideWebhookUrl ?? getSavedN8nWebhookUrl()).trim();

  // 1. Try n8n GitHub Sync Webhook first if configured
  if (n8nUrl) {
    try {
      const res = await fetch(n8nUrl, {
        method: "GET",
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        const payload = await res.json();
        const list: LiveRepoMeta[] = Array.isArray(payload?.featuredRepos)
          ? payload.featuredRepos
          : Array.isArray(payload)
          ? payload
          : [];

        const reposByName: Record<string, LiveRepoMeta> = {};
        list.forEach((repo) => {
          if (repo?.name) reposByName[repo.name] = repo;
        });

        return {
          source: "n8n-webhook",
          repoCount: typeof payload?.repoCount === "number" ? payload.repoCount : list.length || 18,
          syncedAt: formatSyncTime(payload?.syncedAt),
          reposByName,
          n8nUrlConfigured: n8nUrl,
        };
      }
    } catch {
      // Fallback to direct GitHub REST API if n8n endpoint is unreachable
    }
  }

  // 2. Fallback / Direct GitHub REST API Sync
  try {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`
    );
    if (res.ok) {
      const data = (await res.json()) as LiveRepoMeta[];
      if (Array.isArray(data) && data.length > 0) {
        const reposByName: Record<string, LiveRepoMeta> = {};
        data.forEach((repo) => {
          if (repo?.name) reposByName[repo.name] = repo;
        });

        return {
          source: "github-api",
          repoCount: data.length,
          syncedAt: formatSyncTime(),
          reposByName,
          n8nUrlConfigured: n8nUrl,
        };
      }
    }
  } catch {
    // Fallback to static portfolio data
  }

  return {
    source: "cached",
    repoCount: 18,
    syncedAt: "Cached",
    reposByName: {},
    n8nUrlConfigured: n8nUrl,
  };
}
