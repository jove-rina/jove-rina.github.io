# 文档中心

- 状态：稳定
- 当前里程碑：`03-content-curation`
- 更新时间：2026-12-13

## 定位

Jove Rina 品牌站的文档基线。阅读规则时先看根目录 `AGENTS.md`，再看本文。`docs/agents/` 是 collab 生成的协作协议细则，不属于项目文档，各角色不直接修改。

## 当前形态

- 站点是纯静态多页品牌站：首页 `/` 与 7 个项目页 `/projects/<slug>/`，无账号、无后端业务接口、无数据库；构建与部署见 `docs/架构设计.md` 与 `docs/接口契约.md`。
- 角色链路：产品 → 设计 → 开发 → 测试。本项目没有自动化测试；测试按验收口径做人工验证并出报告。
- 根层文档描述现行最终形态；里程碑只放阶段工作，归档时同步回基线，归档后只作参考。
- 现行设计资料在 `docs/design/`：`brand/`、`pages/`、`demos/`、`components/`、`frameworks/`。

```text
docs/
  README.md
  需求文档.md
  设计规范.md
  design/
    brand/ pages/ demos/ components/ frameworks/
  接口契约.md
  架构设计.md
  logs/<role>/
  milestones/
  agents/            # collab 协议细则，由 AGENTS.md 的协作配置生成
```

## 文档索引

| 文档 | 负责人 |
| --- | --- |
| `需求文档.md` | 产品 |
| `设计规范.md` | 设计 |
| `接口契约.md` | 开发 |
| `架构设计.md` | 开发 |
| `milestones/README.md` | 开发 |

设计资料在 `docs/design/`，由设计维护。`CHANGELOG.md` 在仓库根目录。`docs/logs/` 只记录过程，不替代正式文档。
