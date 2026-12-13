import type { ProjectPage } from '../../lib/types'

const PROMPT_ZH = [
  '只为当前项目安装 Collab，并配置它的协作协议。',
  '从 https://github.com/jove-rina/rinova-skills 获取最新的稳定版 collab/vX.Y.Z 标签。',
  '只把 skills/collab 安装到当前 AI 工具能识别的项目技能目录，并阅读 SKILL.md。',
  '如果项目里已有 Collab，先检查版本和本地修改，再决定是否替换。',
  '查看项目结构、现有规则和测试命令，推荐合适的预设；对话和文档使用简体中文。',
  '把角色、测试、提交方式以及如何处理已有 AGENTS.md 等我需要确认的关键选择一次性问我。',
  '确认后用 Collab 生成 AGENTS.md 和协议文档，运行 check，并报告生成的文件和结果。',
  '不要提交或推送。',
].join('\n')

const PROMPT_EN = [
  'Install Collab for this project only and set up its collaboration protocol.',
  'Get the latest stable collab/vX.Y.Z tag from https://github.com/jove-rina/rinova-skills.',
  'Install only skills/collab into the project skills directory recognized by this AI tool and read SKILL.md.',
  'If Collab already exists, check its version and local edits before replacing anything.',
  'Inspect the project structure, existing rules and test commands. Recommend a preset and use English for chat and docs.',
  'Ask me to confirm key choices together, including roles, testing, commit mode and how to handle any existing AGENTS.md.',
  'Once confirmed, use Collab to generate AGENTS.md and the protocol docs, run check and report the files and results.',
  'Do not commit or push.',
].join('\n')

const PROMPT = { zh: PROMPT_ZH, en: PROMPT_EN }

const MANUAL = ['mkdir -p .agents/skills', 'cp -R skills/collab .agents/skills/'].join('\n')

export const page: ProjectPage = {
  slug: 'rinova-skills',
  name: 'Rinova Skills',
  title: 'Rinova Skills — 面向 AI 编程代理的 Agent Skills 集合',
  description: {
    zh: '面向 Claude Code、Codex、Cursor 等 AI 编程代理的 Agent Skills 集合：用 AGENTS.md 承载角色、文档与里程碑，让 AI 按同一套规则工作。',
    en: 'A collection of Agent Skills for Claude Code, Codex, Cursor and other AI coding agents — roles, docs and milestones carried by AGENTS.md, so AI works by the same rules.',
  },
  repo: 'https://github.com/jove-rina/rinova-skills',
  hero: {
    icon: 'blocks',
    title: 'Rinova Skills',
    sub: {
      zh: '面向 AI 编程代理的 Agent Skills 集合：先装 collab，把角色、文档、里程碑和提交规则写进项目。',
      en: 'A collection of Agent Skills for AI coding agents: start with collab to put roles, docs, milestones and commit rules into your project.',
    },
    badges: [
      { icon: 'package', text: 'collab v3.0.1' },
      { icon: 'layers', text: 'Agent Skills', tone: 'green' },
      { icon: 'bot', text: 'Claude Code · Codex · Cursor', tone: 'cyan' },
      { icon: 'shield-check', text: 'MIT', tone: 'pink' },
    ],
    facts: {
      version: 'collab v3.0.1',
      platform: 'Claude Code · Codex · Cursor',
      stack: 'Agent Skills',
      license: 'MIT',
    },
    secondary: {
      label: { zh: 'Releases ↗', en: 'Releases ↗' },
      href: 'https://github.com/jove-rina/rinova-skills/releases',
    },
    install: {
      title: { zh: '安装', en: 'Install' },
      tabs: [
        {
          id: 'prompt',
          label: { zh: 'AI 提示词', en: 'AI prompt' },
          kind: 'prompt',
          command: PROMPT,
          hint: {
            zh: '粘贴到能编辑文件、运行命令的 AI 助手里。共享安装时，把第一行的「只为当前项目安装」换成「安装到当前工具的全局技能目录」。',
            en: 'Paste this into an AI assistant that can edit files and run commands. For a shared install, replace “for this project only” on the first line with “in this tool’s global skills directory”.',
          },
        },
        {
          id: 'manual',
          label: { zh: '手动安装', en: 'Manual' },
          command: MANUAL,
          hint: {
            zh: '从已下载的稳定版仓库根目录执行。全局安装把 <code>.agents/skills/</code> 换成 <code>$HOME/.agents/skills/</code>。',
            en: 'Run from the root of a downloaded stable release. For a global install, replace <code>.agents/skills/</code> with <code>$HOME/.agents/skills/</code>.',
          },
        },
      ],
      blocks: [],
    },
  },
  nav: [
    { href: '#collection', label: { zh: '集合', en: 'Collection' } },
    { href: '#skill', label: { zh: '技能', en: 'Skills' } },
    { href: '#presets', label: { zh: '预设', en: 'Presets' } },
    { href: '#upgrade', label: { zh: '升级', en: 'Upgrade' } },
    { href: '#environment', label: { zh: '环境', en: 'Environment' } },
  ],
  sections: [
    {
      type: 'protocol',
      id: 'collection',
      label: { zh: '集合', en: 'COLLECTION' },
      title: { zh: '一套能被 AI 读懂的协议', en: 'A protocol AI can read' },
      desc: {
        zh: 'Rinova Skills 把协作写成文件，而不是口头约定。角色、文档和里程碑都落在项目里，任何 AI 都能接着做。',
        en: 'Rinova Skills writes collaboration down as files, not verbal agreements. Roles, docs and milestones live in the project, so any AI can pick up the work.',
      },
      aside: 'AGENTS.MD · DOCS · MILESTONES',
      cards: [
        {
          title: { zh: '角色', en: 'Roles' },
          desc: {
            zh: '产品、设计、开发、测试各自负责什么，谁在什么时候接手。',
            en: 'What product, design, development and testing each own — and who takes over when.',
          },
        },
        {
          title: { zh: '文档', en: 'Docs' },
          desc: {
            zh: '需求、设计、开发与测试文档放在哪，现行基线是什么。',
            en: 'Where requirements, design, development and testing docs live, and what the current baseline is.',
          },
        },
        {
          title: { zh: '里程碑', en: 'Milestones' },
          desc: {
            zh: '一次迭代如何立项、交接、归档，什么时候算完成。',
            en: 'How an iteration is scoped, handed off and archived — and when it counts as done.',
          },
        },
      ],
      quote: {
        zh: '先问清楚，再写文件；写完运行检查。',
        en: 'Ask first, write second, run the check last.',
      },
    },
    {
      type: 'skill',
      id: 'skill',
      label: { zh: '技能', en: 'SKILLS' },
      title: { zh: '第一个技能：collab', en: 'The first skill: collab' },
      desc: {
        zh: 'collab 不是模板文件，而是一段会提问、会生成、会自检的协作流程。',
        en: 'collab is not a template pack — it is a collaboration flow that asks, generates and checks itself.',
      },
      aside: '1 SKILL · COLLAB V3.0.1',
      skill: {
        name: 'collab',
        version: 'v3.0.1',
        license: 'MIT',
        desc: {
          zh: '把「角色 × 文档 × 里程碑」协作协议装进项目：先问清角色（产品 / 设计 / 开发 / 测试）、文档范围、测试、日志与语言，再由脚本生成精简的 AGENTS.md 和协议文档，让任何 AI 按同一套规则工作。',
          en: 'collab installs a generic “roles × docs × milestones” collaboration protocol into a project: it asks about roles (PM / Designer / Developer / Tester), doc scope, testing, logging and language, then a bundled script renders a trimmed AGENTS.md and protocol docs that any AI can follow.',
        },
        meta: ['Python 3.8+', { zh: '中英双语', en: 'Chinese & English' }, 'solo · dev-test · team'],
        note: {
          zh: '技能卡按 SKILL.md 入口组织；后续技能沿用同一结构，不把页面写死为 collab。',
          en: 'Each skill is organized around its SKILL.md entry point; later skills reuse this card without hard-coding the page to collab.',
        },
        flowLabel: { zh: '运行方式', en: 'HOW IT RUNS' },
        flow: [
          {
            title: { zh: '安装', en: 'Install' },
            desc: { zh: '把 skills/collab 放进工具识别的技能目录。', en: 'Put skills/collab into the skills directory your tool recognizes.' },
          },
          {
            title: { zh: '确认', en: 'Confirm' },
            desc: {
              zh: '角色、文档范围、测试、提交方式与已有 AGENTS.md。',
              en: 'Roles, doc scope, testing, commit mode and any existing AGENTS.md.',
            },
          },
          {
            title: { zh: '生成', en: 'Generate' },
            desc: { zh: '渲染 AGENTS.md 与协议文档，写入项目。', en: 'Render AGENTS.md and the protocol docs into the project.' },
          },
          {
            title: { zh: '检查', en: 'Check' },
            desc: { zh: '运行 check，报告文件与结果；不自动提交。', en: 'Run check, report the files and results, and never commit.' },
          },
        ],
      },
    },
    {
      type: 'presets',
      id: 'presets',
      label: { zh: '预设', en: 'PRESETS' },
      title: { zh: '三种预设，按协作方式选', en: 'Three presets, one per way of working' },
      desc: {
        zh: '预设决定角色怎么分、什么时候交接。先选最接近团队现状的一种，之后还能改。',
        en: 'A preset decides how roles are split and when work changes hands. Start with the one closest to how you work today; you can change it later.',
      },
      aside: 'SOLO · DEV-TEST · TEAM',
      cards: [
        {
          name: 'solo',
          roles: [{ zh: '一个 AI', en: 'One AI' }, { zh: '多角色', en: 'Many roles' }],
          desc: {
            zh: '单人开发，一个 AI 顺序承担产品、设计、开发与测试。',
            en: 'For one developer: a single AI takes product, design, development and testing in sequence.',
          },
          foot: 'ONE DEVELOPER',
        },
        {
          name: 'dev-test',
          roles: [{ zh: '开发', en: 'Dev' }, { zh: '测试', en: 'Test' }],
          desc: {
            zh: '开发与测试分开，开发完成后交给测试，修复后回归。',
            en: 'Development and testing are separate: hand off after development, then regression-test fixes.',
          },
          foot: 'DEV → TEST',
        },
        {
          name: 'team',
          roles: [
            { zh: '产品', en: 'Product' },
            { zh: '设计', en: 'Design' },
            { zh: '开发', en: 'Dev' },
            { zh: '测试', en: 'Test' },
          ],
          desc: {
            zh: '小团队完整链路，每步交接都有文档和日志。',
            en: 'The full chain for a small team, with docs and logs at every handoff.',
          },
          foot: 'FULL CHAIN',
        },
      ],
    },
    {
      type: 'commands',
      id: 'upgrade',
      label: { zh: '升级', en: 'UPGRADE' },
      title: { zh: '升级与维护', en: 'Upgrade and maintain' },
      desc: {
        zh: '先预览，再指定标签。升级只改技能与协议文件，不替你提交。',
        en: 'Preview first, then pin a tag. Upgrading only touches skill and protocol files — it never commits for you.',
      },
      aside: 'PREVIEW → APPLY',
      boxes: [
        {
          title: { zh: '预览版本与文件变化', en: 'Preview version and file changes' },
          tag: 'STEP 01',
          code: ['SKILL=".agents/skills/collab"', 'python3 "$SKILL/scripts/update.py" --project .'].join('\n'),
        },
        {
          title: { zh: '应用指定标签', en: 'Apply a pinned tag' },
          tag: 'STEP 02',
          code: [
            'TAG="collab/vX.Y.Z"',
            'python3 "$SKILL/scripts/update.py" --project . --tag "$TAG" --apply',
          ].join('\n'),
        },
      ],
      note: {
        zh: '全局安装时把 SKILL 改为 "$HOME/.agents/skills/collab"。升级前确认标签与本地修改，避免覆盖项目自己的规则。',
        en: 'For a global install, change SKILL to "$HOME/.agents/skills/collab". Confirm the tag and local edits before upgrading so project-specific rules are not overwritten.',
      },
    },
    {
      type: 'env',
      id: 'environment',
      label: { zh: '环境', en: 'ENVIRONMENT' },
      title: { zh: '支持的工具与环境', en: 'Supported tools and environment' },
      desc: {
        zh: '只要 AI 能编辑文件、运行命令，就能用这套协议。',
        en: 'If an AI can edit files and run commands, it can use the protocol.',
      },
      aside: 'TOOLS · RUNTIME · LOCATION',
      rows: [
        {
          key: { zh: '工具', en: 'Tools' },
          value: {
            zh: 'Claude Code · Codex · Cursor · 其他 AI 编程代理',
            en: 'Claude Code · Codex · Cursor · other AI coding agents',
          },
        },
        {
          key: { zh: '环境', en: 'Runtime' },
          value: {
            zh: 'Python 3.8+；在线安装与升级需要 Git 和 GitHub 访问',
            en: 'Python 3.8+; online install and upgrade need Git and GitHub access',
          },
        },
        {
          key: { zh: '安装位置', en: 'Location' },
          value: {
            zh: '项目级 <code>.agents/skills/</code> 或全局 <code>$HOME/.agents/skills/</code>',
            en: 'Project-level <code>.agents/skills/</code> or global <code>$HOME/.agents/skills/</code>',
          },
        },
        {
          key: { zh: '文档语言', en: 'Docs' },
          value: { zh: '中文 · English', en: 'Chinese · English' },
        },
      ],
      note: {
        zh: '许可 MIT。仓库与版本见顶部概览。',
        en: 'Licensed MIT. Repository and version live in the overview above.',
      },
    },
  ],
  footer: { license: 'MIT' },
}
