import type { Loc } from './loc'
import type { ProjectPage } from './types'

export function renderSkills(loc: Loc, page: ProjectPage): string {
  const t = (key: string, zh: string, en: string) => loc.span('skills.' + key, { zh, en })
  const repo = page.repo
  return `<article class="skills-guide">
<div class="wrap">
  <section id="skill">
    <small>01 / ${t('examples','使用场景','Examples')}</small>
    <h2>${t('cases','同一个工作台，两种改法','One dashboard, two different requests')}</h2>
    <div class="sg-grid">
      <div>
        <b>${t('small','沿用现有组件','Use an existing component')}</b>
        <h3>${t('button','“给工具栏加个导出按钮。”','“Add an Export button to the toolbar.”')}</h3>
        <p>${t('direct','项目已约定，小改动可以直接做。助手沿用现有按钮组件，接上已有的导出功能。','Your rules allow small changes. The assistant can reuse the standard button and connect it to the existing export action.')}</p>
        <p>${t('check','验收时，选中两行，检查文件里是否只有这两行。再取消选择，确认按钮已禁用。','Select two rows and check that only those rows appear in the file. Clear the selection and check that the button is disabled.')}</p>
      </div>
      <div>
        <b>${t('big','先确认方向','Agree on a direction first')}</b>
        <h3>${t('workspace','“重新设计整个工作台。”','“Redesign the whole dashboard.”')}</h3>
        <p>${t('explore','如果项目启用了设计角色，可以直接提出需求。先问清最常用的任务，再拿同一个任务比较两种布局。','With the design role enabled, you can ask for a redesign directly. Identify the most common task, then compare two layouts using that task.')}</p>
        <p>${t('review','你选了左侧导航，只是定了方向。补齐空白、加载和失败状态后，再按约定验收。项目要求人工审批时，助手会等你批准再交接。','Choosing a sidebar settles the direction. Review the empty, loading and error states against your criteria before signing off. If human approval is required, the handoff waits for it.')}</p>
      </div>
    </div>
  </section>
  <section id="files">
    <small>02 / ${t('files','项目文件','Project files')}</small>
    <h2>${t('where','下次打开项目，规矩还在','The rules stay with your project')}</h2>
    <div class="sg-grid">
      <div>
        <b>AGENTS.md</b>
        <p>${t('entry','支持项目规则的 AI 助手可以从这里读到你的约定。比如，你可以把刚才的约定写成这样。','Assistants that support project instructions can read your rules here. Here’s how you might phrase the dashboard rules.')}</p>
        <blockquote>${t('sample','小改动复用现有组件。改变导航前先和我确认。交付时列出你检查了什么，还有什么没验证。','Reuse existing components for small changes. Ask me before changing navigation. At handoff, list what you checked and what remains unverified.')}</blockquote>
      </div>
      <div>
        <b>docs/agents/</b>
        <p>${t('docs','默认在这里写角色分工、交接步骤和验收细则。','By default, this folder holds detailed guides for roles, handoffs and acceptance checks.')}</p>
        <b>.collab/settings.json</b>
        <p>${t('settings','这里保存生成规则的配置。已有 AGENTS.md 时先确认怎么合并。手写约定放在「项目补充」区，重新生成时会保留。','Collab stores its settings here. Agree on how to merge an existing AGENTS.md first. Keep handwritten rules in the project notes section so they survive regeneration.')}</p>
      </div>
    </div>
    <p id="presets">${t('solo','一个人也能用。solo 从开发角色开始。想把开发和测试分开，选 dev-test。团队可以从 team 开始，再按实际分工调整角色、权限和交接方式。','Working alone? Start with solo for development. Choose dev-test for a separate testing role, or start with team and adjust roles, permissions and handoffs to fit your group.')}</p>
  </section>
  <section id="setup">
    <small>03 / ${t('first','首次配置','First setup')}</small>
    <h2>${t('paste','发完提示词，接下来做什么？','What happens after you send the prompt?')}</h2>
    <a href="#install">${t('back','回到首屏复制提示词 ↑','Back to the setup prompt ↑')}</a>
    <p>${t('next','核对助手建议的角色、测试命令和提交方式。确认后，让它生成文件并报告检查结果。默认只临时使用技能，项目里不留技能副本。','Review the suggested roles, test commands and commit policy. Once you agree, have the assistant generate the files and report the checks. By default, setup leaves no skill copy in the project.')}</p>
    <details id="environment"><summary>${t('manual','环境要求与手动安装','Requirements and manual setup')}</summary>
      <p>${t('env','助手需要能编辑文件和运行命令。生成规则需要 Python 3.8 或更高版本。在线安装和升级还需要 Git 和 GitHub 访问权限。','Your assistant needs file editing and shell access. Generation requires Python 3.8 or later. Online setup and upgrades also require Git and access to GitHub.')}</p>
      <p><a href="${repo}/releases/tag/collab/v3.4.0">${t('release','下载 Collab 3.4.0 源码 ↗','Download Collab 3.4.0 source ↗')}</a></p>
      <p>${t('shared','只有团队要共享技能时才需要复制。解压后，在目标项目根目录运行下面的命令，替换第一行路径。已有副本时请走升级流程。','Only copy the skill if your team wants a shared installation. Extract the archive, replace the path on the first line and run this from your project root. For an existing copy, use the upgrade guide.')}</p>
      <pre>source_dir="/path/to/extracted-release"
mkdir -p .agents/skills
test ! -e .agents/skills/collab &amp;&amp; cp -R "$source_dir/skills/collab" .agents/skills/</pre>
      <p>${t('after','复制后，请助手阅读 .agents/skills/collab/SKILL.md，再按项目情况配置规则并运行检查。','Ask your assistant to read .agents/skills/collab/SKILL.md, configure the project rules with you and run the check.')}</p>
    </details>
  </section>
  <section id="upgrade">
    <small>04 / ${t('update','已有项目','Existing projects')}</small>
    <h2>${t('preview','先看会改什么，再决定是否升级','Preview the changes before upgrading')}</h2>
    <p>${t('ask','把下面的要求发给项目里的 AI 助手。看到预览后，可以只升级协议、完整迁移，或取消。','Send this request to your project assistant. After the preview, choose a protocol-only upgrade, a full migration or cancel.')}</p>
    <div data-install class="vb-cmd-pane">
      <div class="vb-pane-bar"><span>Collab 3.4.0</span><button class="copy-btn" type="button" data-copy><span class="copy-label">复制</span></button></div>
      <div class="vb-cmd-body" data-install-body>${t('prompt','请确认当前 Collab 的来源、安装方式和项目协议版本。保留个人安装、已有配置和项目补充。从 https://github.com/rinova-studio/rinova-skills 核对正式标签 collab/v3.4.0，仅预览项目升级。列出差异、新增默认值、受影响文档数量和本地改动。遇到冲突先停下。让我选择只升级协议、完整迁移或取消。只有完整迁移涉及文档改动时，才问我保留备份还是验证后仅清理本次文档备份。保留旧备份。按选定范围和标签重新预览。得到批准后应用并运行 check，分别报告技能和协议版本。不要提交或推送。','Identify the active Collab source, installation method and project protocol version. Preserve personal installations, settings and project notes. Verify collab/v3.4.0 at https://github.com/rinova-studio/rinova-skills and preview the project upgrade only. Show the diff, new defaults, affected document count and local edits. Stop on conflicts. Offer a protocol-only upgrade, full migration or cancellation. Only if full migration affects documents, ask whether to keep backups or remove just this run’s document backups after verification. Preserve older backups. Preview my choices again using the same tag. Apply only after approval, run check and report skill and protocol versions separately. Do not commit or push.')}</div>
    </div>
    <p>${t('scope','只升级协议会保留项目历史文档。完整迁移还会适配需要变更的文档。只有涉及文档改动时才需选择备份方式。建议保留备份，也可以在验证成功后只清理本次生成的文档备份。以前的备份不动。','A protocol-only upgrade leaves project history untouched. A full migration also adapts affected documents. If documents need changes, keep backups (recommended) or remove only this run’s document backups after verification succeeds. Earlier backups stay intact.')}</p>
    <a href="${repo}/tree/collab/v3.4.0/skills/collab">${t('guide','查看官方技能说明 ↗','Read the official skill guide ↗')}</a>
  </section>
</div></article>`
}
