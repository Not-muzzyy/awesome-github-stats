const octicons = require('@primer/octicons');
const { BADGES } = require('./src/lib/badges-data.ts'); // Wait, require can't load .ts directly easily.

// I'll just write a script to check specific ones
const icons = [
  'repo', 'star', 'repo-forked', 'git-commit', 'git-pull-request', 'issue-opened', 'issue-closed', 'git-branch', 'tag', 'people', 'heart', 'person-add', 'organization', 'comment-discussion', 'code', 'browser', 'server', 'codespaces', 'device-mobile', 'device-desktop', 'infinity', 'database', 'cloud', 'shield-lock', 'graph', 'hubot', 'paintbrush', 'beaker', 'workflow', 'play', 'pulse', 'clock', 'check-circle', 'archive', 'trash', 'tools', 'mortar-board', 'book', 'terminal', 'moon', 'cup', 'flame', 'zap', 'rocket', 'verified', 'thumbsup', 'thumbsdown', 'bug', 'milestone', 'light-bulb', 'mark-github', 'briefcase', 'person', 'id-badge', 'pencil', 'unmute', 'video', 'plug', 'command-palette', 'dependabot', 'package', 'globe', 'bar-chart', 'file', 'markdown', 'file-code', 'table', 'image', 'file-directory', 'key', 'shield', 'gear', 'history', 'search', 'sparkle', 'gift', 'medal', 'pin', 'bookmark'
];

const missing = icons.filter(icon => !octicons[icon]);
console.log('Missing:', missing);
