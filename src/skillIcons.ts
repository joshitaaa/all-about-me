import {
  siPython, siGo, siJavascript, siC, siMysql, siGnubash,
  siSpringboot, siReact, siNextdotjs, siVuedotjs, siRedis, siRabbitmq,
  siDocker, siKubernetes, siTerraform, siLinux, siGit, siGitlab, siJira, siSelenium,
  siPytorch, siTensorflow, siKeras, siPandas, siScikitlearn,
} from 'simple-icons';

export interface SkillIcon {
  /** SVG path on a 24x24 grid, from simple-icons. */
  path?: string;
  hex: string;
  /** Shown instead of a glyph for brands simple-icons doesn't ship (AWS, Tableau). */
  monogram?: string;
}

const fromSi = (i: { path: string; hex: string }): SkillIcon => ({ path: i.path, hex: `#${i.hex}` });

export const SKILL_ICONS: Record<string, SkillIcon> = {
  // simple-icons only ships OpenJDK's penguin-like mascot, so Java gets a hand-drawn coffee cup.
  java: {
    hex: '#E76F00',
    path: 'M4 12h13v3.2c0 2.9-2.3 5.3-5.2 5.3H9.2C6.3 20.5 4 18.1 4 15.2zM17 13h1.2a2.6 2.6 0 0 1 0 5.2h-1.8v-1.7h1.8a.9.9 0 0 0 0-1.8H17zM3 21.3h15.5V23H3zM8.2 2.5c1.6 1.6-.9 2.6.1 4.3.4.7 1.1 1.2 1.1 1.2s-2.6-.4-3-2.4C6.2 4 8.2 3.7 8.2 2.5zM12.6 1c1.8 1.9-1 3-.2 5 .3.8 1 1.3 1 1.3s-2.8-.5-3.1-2.9C10 3 12.6 2.5 12.6 1z',
  },
  python: fromSi(siPython),
  go: fromSi(siGo),
  javascript: fromSi(siJavascript),
  c: fromSi(siC),
  sql: fromSi(siMysql),
  bash: fromSi(siGnubash),
  springboot: fromSi(siSpringboot),
  react: fromSi(siReact),
  nextjs: fromSi(siNextdotjs),
  vue: fromSi(siVuedotjs),
  redis: fromSi(siRedis),
  rabbitmq: fromSi(siRabbitmq),
  aws: { hex: '#FF9900', monogram: 'aws' },
  docker: fromSi(siDocker),
  kubernetes: fromSi(siKubernetes),
  terraform: fromSi(siTerraform),
  linux: fromSi(siLinux),
  git: fromSi(siGit),
  gitlab: fromSi(siGitlab),
  jira: fromSi(siJira),
  selenium: fromSi(siSelenium),
  pytorch: fromSi(siPytorch),
  tensorflow: fromSi(siTensorflow),
  keras: fromSi(siKeras),
  pandas: fromSi(siPandas),
  sklearn: fromSi(siScikitlearn),
  tableau: { hex: '#E97627', monogram: 'Tb' },
};

/** Near-black brand colours (Next.js, Git on dark) vanish on the cave background, so lift them. */
export function logoColor(hex: string, onDark: boolean): string {
  const n = parseInt(hex.slice(1), 16);
  const lum = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
  if (onDark && lum < 0.2) return '#E7E5E4';
  return hex;
}
