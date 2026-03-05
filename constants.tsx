
import React from 'react';
import { Repository, User, FileNode, Commit, PullRequest } from './types';

export const MOCK_USER: User = {
  id: 'u1',
  name: 'Shannon Dev',
  avatar: 'https://picsum.photos/seed/shannon/100/100',
  status: 'online'
};

export const MOCK_REPOS: Repository[] = [
  {
    id: 'r1',
    name: 'quantum-core',
    description: 'High-performance engine for distributed quantum computing simulations.',
    owner: 'GitStore',
    stars: 1240,
    forks: 85,
    healthScore: 94,
    lastUpdated: '2 hours ago',
    isPrivate: false,
    language: 'TypeScript'
  },
  {
    id: 'r2',
    name: 'neural-flow',
    description: 'Predictive analytics middleware for real-time data streaming.',
    owner: 'GitStore',
    stars: 843,
    forks: 42,
    healthScore: 78,
    lastUpdated: '1 day ago',
    isPrivate: true,
    language: 'Python'
  },
  {
    id: 'r3',
    name: 'react-nexus',
    description: 'Advanced UI component library with built-in AI assistive features.',
    owner: 'GitStore',
    stars: 2100,
    forks: 310,
    healthScore: 88,
    lastUpdated: '4 hours ago',
    isPrivate: false,
    language: 'React'
  }
];

export const MOCK_FILE_TREE: FileNode[] = [
  {
    name: 'src',
    type: 'folder',
    children: [
      { name: 'App.tsx', type: 'file', language: 'typescript', content: 'export default function App() {\n  return <div>Hello World</div>;\n}' },
      { name: 'index.tsx', type: 'file', language: 'typescript', content: 'import React from "react";\nimport ReactDOM from "react-dom";' },
      {
        name: 'components',
        type: 'folder',
        children: [
          { name: 'Header.tsx', type: 'file', language: 'typescript' },
          { name: 'Sidebar.tsx', type: 'file', language: 'typescript' }
        ]
      }
    ]
  },
  { name: 'package.json', type: 'file', language: 'json' },
  { name: 'README.md', type: 'file', language: 'markdown' },
  { name: 'tsconfig.json', type: 'file', language: 'json' }
];

export const MOCK_COMMITS: Commit[] = [
  { id: 'c1', message: 'feat: add ai health score integration', author: 'shannon', date: '2h ago', sha: 'a7b8c9d' },
  { id: 'c2', message: 'fix: resolving race conditions in worker', author: 'alex', date: '5h ago', sha: 'e1f2g3h' },
  { id: 'c3', message: 'docs: updated api specification', author: 'shannon', date: 'Yesterday', sha: 'i4j5k6l' },
  { id: 'c4', message: 'chore: bump dependencies', author: 'bot', date: '2 days ago', sha: 'm7n8o9p' }
];

export const COLLABORATORS: User[] = [
  { id: 'u2', name: 'Alex Rivera', avatar: 'https://picsum.photos/seed/alex/100/100', status: 'online' },
  { id: 'u3', name: 'Jordan Smith', avatar: 'https://picsum.photos/seed/jordan/100/100', status: 'busy' },
  { id: 'u4', name: 'Sarah Chen', avatar: 'https://picsum.photos/seed/sarah/100/100', status: 'offline' }
];

export const MOCK_PULL_REQUESTS: PullRequest[] = [
  {
    id: 'pr1',
    title: 'feat: implement advanced caching layer',
    description: 'This PR introduces a Redis-backed caching layer to improve query performance by up to 40%.',
    author: COLLABORATORS[0],
    status: 'open',
    createdAt: '3 hours ago',
    baseBranch: 'main',
    headBranch: 'feat/caching-layer',
    filesChanged: 4,
    additions: 156,
    deletions: 24,
    diff: `
<<<<
+ export class CacheManager {
+   private redis: Redis;
+   constructor() {
+     this.redis = new Redis(process.env.REDIS_URL);
+   }
+   async get(key: string) {
+     return await this.redis.get(key);
+   }
+ }
>>>>
    `
  },
  {
    id: 'pr2',
    title: 'fix: memory leak in stream processor',
    description: 'Fixes a significant memory leak where event listeners were not being properly cleaned up after stream completion.',
    author: COLLABORATORS[1],
    status: 'open',
    createdAt: 'Yesterday',
    baseBranch: 'main',
    headBranch: 'fix/mem-leak',
    filesChanged: 2,
    additions: 45,
    deletions: 12,
    diff: `
<<<<
- stream.on('data', (chunk) => {
-   process(chunk);
- });
+ const onData = (chunk) => process(chunk);
+ stream.on('data', onData);
+ stream.on('end', () => stream.removeListener('data', onData));
>>>>
    `
  }
];

export const CODING_STANDARDS = `
1. Use TypeScript for all new code.
2. Prefer functional components and hooks over class components.
3. Use descriptive variable and function names.
4. Follow the "Clean Code" principles: functions should do one thing.
5. Ensure all asynchronous operations are properly handled with try/catch.
6. Use Tailwind CSS for styling.
7. Maintain high test coverage for business logic.
8. Avoid using 'any' type; use proper interfaces or types.
9. Use ES6+ features where applicable.
10. Document complex logic with clear comments.
`;
