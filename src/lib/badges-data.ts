export interface BadgeDef {
  id: string;
  label: string;
  icon: string;
  color: 'accent' | 'success' | 'warning' | 'error' | 'neutral';
}

export const BADGES: BadgeDef[] = [
  // GitHub & Git Concepts
  { id: 'repo', label: 'Repositories', icon: 'repo', color: 'accent' },
  { id: 'stars', label: 'Stars', icon: 'star', color: 'warning' },
  { id: 'forks', label: 'Forks', icon: 'repo-forked', color: 'neutral' },
  { id: 'commits', label: 'Commits', icon: 'git-commit', color: 'success' },
  { id: 'prs', label: 'Pull Requests', icon: 'git-pull-request', color: 'success' },
  { id: 'issues', label: 'Issues', icon: 'issue-opened', color: 'error' },
  { id: 'closed-issues', label: 'Closed Issues', icon: 'issue-closed', color: 'success' },
  { id: 'branches', label: 'Branches', icon: 'git-branch', color: 'accent' },
  { id: 'releases', label: 'Releases', icon: 'tag', color: 'accent' },
  { id: 'contributors', label: 'Contributors', icon: 'people', color: 'neutral' },
  { id: 'sponsors', label: 'Sponsors', icon: 'heart', color: 'error' },
  { id: 'followers', label: 'Followers', icon: 'person-add', color: 'accent' },
  { id: 'organizations', label: 'Organizations', icon: 'organization', color: 'neutral' },
  { id: 'discussions', label: 'Discussions', icon: 'comment-discussion', color: 'accent' },
  { id: 'gists', label: 'Gists', icon: 'code', color: 'neutral' },

  // Tech & Roles
  { id: 'frontend', label: 'Frontend', icon: 'browser', color: 'accent' },
  { id: 'backend', label: 'Backend', icon: 'server', color: 'warning' },
  { id: 'fullstack', label: 'Full Stack', icon: 'codespaces', color: 'success' },
  { id: 'mobile', label: 'Mobile Dev', icon: 'device-mobile', color: 'accent' },
  { id: 'desktop', label: 'Desktop Dev', icon: 'device-desktop', color: 'neutral' },
  { id: 'devops', label: 'DevOps', icon: 'infinity', color: 'warning' },
  { id: 'database', label: 'Databases', icon: 'database', color: 'accent' },
  { id: 'cloud', label: 'Cloud computing', icon: 'cloud', color: 'accent' },
  { id: 'security', label: 'Security', icon: 'shield-lock', color: 'success' },
  { id: 'data-science', label: 'Data Science', icon: 'graph', color: 'warning' },
  { id: 'ai', label: 'Artificial Intel', icon: 'hubot', color: 'accent' },
  { id: 'design', label: 'UI/UX Design', icon: 'paintbrush', color: 'warning' },
  { id: 'testing', label: 'QA & Testing', icon: 'beaker', color: 'success' },
  { id: 'architecture', label: 'Architecture', icon: 'workflow', color: 'neutral' },
  { id: 'game-dev', label: 'Game Dev', icon: 'play', color: 'error' },

  // Status & Activity
  { id: 'active', label: 'Active', icon: 'pulse', color: 'success' },
  { id: 'paused', label: 'Paused', icon: 'clock', color: 'warning' },
  { id: 'completed', label: 'Completed', icon: 'check-circle', color: 'success' },
  { id: 'archived', label: 'Archived', icon: 'archive', color: 'neutral' },
  { id: 'deprecated', label: 'Deprecated', icon: 'trash', color: 'error' },
  { id: 'building', label: 'Building', icon: 'tools', color: 'accent' },
  { id: 'learning', label: 'Learning', icon: 'mortar-board', color: 'accent' },
  { id: 'reading', label: 'Reading', icon: 'book', color: 'neutral' },
  { id: 'coding', label: 'Coding', icon: 'terminal', color: 'success' },
  { id: 'sleeping', label: 'Sleeping', icon: 'moon', color: 'neutral' },
  { id: 'coffee', label: 'Coffee', icon: 'smiley', color: 'warning' },
  { id: 'streak', label: 'Streak', icon: 'flame', color: 'error' },
  { id: 'fast', label: 'Blazing Fast', icon: 'zap', color: 'warning' },
  { id: 'rocket', label: 'Launched', icon: 'rocket', color: 'error' },
  { id: 'verified', label: 'Verified', icon: 'verified', color: 'success' },
  { id: 'approved', label: 'Approved', icon: 'thumbsup', color: 'success' },
  { id: 'rejected', label: 'Rejected', icon: 'thumbsdown', color: 'error' },
  { id: 'bug', label: 'Bugs Squashed', icon: 'bug', color: 'warning' },
  { id: 'goal', label: 'Goal Reached', icon: 'milestone', color: 'success' },
  { id: 'idea', label: 'Idea', icon: 'light-bulb', color: 'warning' },

  // Projects & Infrastructure
  { id: 'opensource', label: 'Open Source', icon: 'mark-github', color: 'neutral' },
  { id: 'enterprise', label: 'Enterprise', icon: 'briefcase', color: 'accent' },
  { id: 'freelance', label: 'Freelance', icon: 'person', color: 'warning' },
  { id: 'portfolio', label: 'Portfolio', icon: 'id-badge', color: 'neutral' },
  { id: 'blog', label: 'Blog', icon: 'pencil', color: 'accent' },
  { id: 'podcast', label: 'Podcast', icon: 'unmute', color: 'neutral' },
  { id: 'video', label: 'Video', icon: 'video', color: 'error' },
  { id: 'api', label: 'API Builder', icon: 'plug', color: 'accent' },
  { id: 'cli', label: 'CLI Tools', icon: 'command-palette', color: 'neutral' },
  { id: 'bots', label: 'Bot Builder', icon: 'dependabot', color: 'accent' },
  { id: 'packages', label: 'Packages', icon: 'package', color: 'neutral' },
  { id: 'actions', label: 'Actions', icon: 'play', color: 'accent' },
  { id: 'cdn', label: 'CDN Edge', icon: 'globe', color: 'success' },
  { id: 'analytics', label: 'Analytics', icon: 'graph', color: 'accent' },
  { id: 'docs', label: 'Documentation', icon: 'file', color: 'neutral' },

  // Files & Resources
  { id: 'markdown', label: 'Markdown', icon: 'markdown', color: 'neutral' },
  { id: 'json', label: 'JSON Data', icon: 'file-code', color: 'warning' },
  { id: 'csv', label: 'CSV Exports', icon: 'table', color: 'success' },
  { id: 'images', label: 'Images', icon: 'image', color: 'accent' },
  { id: 'assets', label: 'Static Assets', icon: 'file-directory', color: 'neutral' },
  { id: 'key', label: 'Keys/Auth', icon: 'key', color: 'error' },
  { id: 'cert', label: 'Certificates', icon: 'shield', color: 'success' },
  { id: 'config', label: 'Config', icon: 'gear', color: 'neutral' },
  { id: 'history', label: 'History', icon: 'history', color: 'neutral' },
  { id: 'search', label: 'Search', icon: 'search', color: 'accent' },

  // Miscellaneous Fun
  { id: 'magic', label: 'Magic', icon: 'sparkle', color: 'warning' },
  { id: 'gift', label: 'Gift', icon: 'gift', color: 'error' },
  { id: 'medal', label: 'Award', icon: 'verified', color: 'warning' },
  { id: 'pin', label: 'Pinned', icon: 'pin', color: 'error' },
  { id: 'bookmark', label: 'Saved', icon: 'bookmark', color: 'accent' },
];
