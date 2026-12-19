import type { ProjectPage } from '../../lib/types'

const PROMPT_ZH = [
  '请用 Collab 帮我设置这个项目的协作规则。',
  '从 https://github.com/rinova-studio/rinova-skills 获取最新的稳定版 collab/vX.Y.Z 标签。',
  '从临时目录使用 skills/collab，阅读 SKILL.md，保留个人安装。',
  '如果项目里已有 Collab，先检查版本和本地修改，再决定是否替换。',
  '查看项目结构、现有规则和测试命令，推荐合适的预设；对话和文档使用简体中文。',
  '把角色、测试、提交方式以及如何处理已有 AGENTS.md 等我需要确认的关键选择一次性问我。',
  '确认后用 Collab 生成 AGENTS.md 和协议文档，运行 check，并报告生成的文件和结果。',
  '不要提交或推送。',
].join('\n')

const PROMPT_EN = [
  'Help me set up project rules with Collab.',
  'Get the latest stable collab/vX.Y.Z tag from https://github.com/rinova-studio/rinova-skills.',
  'Use skills/collab from a temporary directory. Read SKILL.md and preserve personal installations.',
  'If Collab already exists, check its version and local edits before replacing anything.',
  'Inspect the project structure, existing rules and test commands. Recommend a preset and use English for chat and docs.',
  'Ask me to confirm key choices together, including roles, testing, commit mode and how to handle any existing AGENTS.md.',
  'Once confirmed, use Collab to generate AGENTS.md and the protocol docs, run check and report the files and results.',
  'Do not commit or push.',
].join('\n')

const PROMPT = { zh: PROMPT_ZH, en: PROMPT_EN }

export const page: ProjectPage = {
  slug: 'rinova-skills',
  name: 'Rinova Skills',
  title: 'Rinova Skills — 让 AI 按照你的项目习惯工作',
  description: {
    zh: '用 Rinova Skills 里的 Collab 写下哪些改动能直接做、哪些要先问、完成后怎么验收，供支持项目规则的 AI 助手参考。',
    en: 'Use Collab from Rinova Skills to record what AI assistants can change, when to ask and how to check the result.',
  },
  repo: 'https://github.com/rinova-studio/rinova-skills',
  hero: {
    icon: 'blocks',
    title: 'Rinova Skills',
    sub: {
      zh: '让 AI 按照你的项目习惯工作。用 Rinova Skills 里的 Collab 写下具体约定，比如改导航前先问你，交付前跑一遍测试。',
      en: 'Help AI work the way you do. Use Collab from Rinova Skills to save instructions like “Ask before changing navigation and run the tests before handing over.”',
    },
    badges: [
      { icon: 'package', text: 'Collab v3.4.0' },
      { icon: 'layers', text: 'Agent Skills', tone: 'green' },
      { icon: 'bot', text: 'AI coding assistants', tone: 'cyan' },
      { icon: 'shield-check', text: 'MIT', tone: 'pink' },
    ],
    facts: {
      version: 'Collab v3.4.0',
      platform: { zh: 'AI 编程助手', en: 'AI coding assistants' },
      stack: 'Agent Skills',
      license: 'MIT',
    },
    secondary: {
      label: { zh: '版本发布 ↗', en: 'Releases ↗' },
      href: 'https://github.com/rinova-studio/rinova-skills/releases',
    },
    install: {
      mark: 'AI PROMPT',
      title: { zh: '安装', en: 'Install' },
      tabs: [
        {
          id: 'prompt',
          label: { zh: 'AI 提示词', en: 'AI prompt' },
          kind: 'prompt',
          command: PROMPT,
          previewLines: 2,
          hint: {
            zh: '用能读写项目文件、执行命令的 AI 助手（如 Claude Code、Codex、Cursor 等）打开项目，把完整提示词粘贴到对话框。',
            en: 'Use an AI assistant that can read and write project files and run commands, such as Claude Code, Codex or Cursor. Open your project and paste the full prompt into the chat.',
          },
        },
      ],
      blocks: [],
    },
  },
  nav: [
    { href: '#skill', label: { zh: '看例子', en: 'Examples' } },
    { href: '#files', label: { zh: '项目文件', en: 'Files' } },
    { href: '#setup', label: { zh: '首次配置', en: 'Setup' } },
    { href: '#upgrade', label: { zh: '已有项目升级', en: 'Upgrade' } },
  ],
  sections: [],
}
