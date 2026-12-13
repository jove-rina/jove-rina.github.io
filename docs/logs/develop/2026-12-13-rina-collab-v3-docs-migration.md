# collab v3 文档结构迁移

- 角色：开发
- 人员：Rina
- 里程碑：无

## 2026-12-13 13:00 按 collab 3.0 规范迁移文档结构

- 分支：main
- 状态：已完成｜文档结构、根文档名、日志目录和现行引用已对齐 collab 3.0；归档里程碑与历史日志内容未改

### 过程

按仓库所有者要求，把项目文档完全对齐 collab 3.0：

- 根文档改名：`docs/PRD.md` → `docs/需求文档.md`，`docs/API与使用说明.md` → `docs/接口契约.md`。
- 设计资料归并：`docs/components/`、`docs/demos/`、`docs/frameworks/` 移入 `docs/design/`；`docs/pages/` 的入口并入 `docs/design/pages/README.md`，两个只作指针的页面文件删除。
- 日志目录规范化：`docs/logs/designer/` → `docs/logs/design/`，`docs/logs/developer/` → `docs/logs/develop/`，`docs/logs/owner/` 并入 `docs/logs/product/`。
- 更新现行文档中的路径引用；归档里程碑 `1-brand-redesign`、`2-transition-detail-logo` 和历史日志内容保持原样。
- 重写 `docs/README.md`、`docs/milestones/README.md`、`docs/logs/README.md`，并把 `AGENTS.md` 的「项目补充」改为项目约定。

### 改动文件

- `docs/需求文档.md`、`docs/接口契约.md`
- `docs/design/README.md`、`docs/design/pages/README.md`
- `docs/design/components/`、`docs/design/demos/`、`docs/design/frameworks/`
- `docs/README.md`、`docs/milestones/README.md`、`docs/logs/README.md`
- `docs/logs/design/`、`docs/logs/develop/`、`docs/logs/product/`
- 相关现行文档的路径引用
- `AGENTS.md`（项目补充）

### 检查结果

- `collab check` 通过。
- 当前文档链接检查通过；归档里程碑与历史日志的旧路径引用保持原样。
- 本次只改文档，未运行 `pnpm typecheck` / `pnpm build`。
