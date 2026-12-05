# 里程碑 2 设计规范：Web 透明背景 PNG 图标（M2-3）

> 状态：归档参考（2026-12-06）。现行图标说明见 `docs/design/brand/README.md`。
> 归属角色：设计师
> 所属里程碑：`2-transition-detail-logo`
> 对应需求：`M2-3`（LOGO 动画与图标细节）
> 图标资产目录：`./assets/favicon/`

---

## 1. 变更说明

原 `index.html` 使用内联 `data:image/svg+xml` 并带有一个深黑圆角底块（`<rect width="32" height="32" rx="7" fill="#09090B"/>`）。根据仓库所有者最新口径，**Web 端 Favicon 取消黑底，统一改用背景完全透明（RGBA Alpha = 0）的 PNG 图标**。

---

## 2. 已产出透明背景 PNG 资产清单

所有 PNG 均基于 `Solaris Orbit` 标准矢量（`viewBox="0 0 32 32"`，外环/内轨 `#F4F4F6`，卫星与核心 `#E8A855`）经超采样抗锯齿渲染生成，背景 100% 透明：

| 文件名 | 尺寸 | 用途 | 源文件位置 |
| --- | --- | --- | --- |
| `favicon-32x32.png` | `32×32` | 标准浏览器标签页图标 | `./assets/favicon/favicon-32x32.png` |
| `favicon-64x64.png` | `64×64` | 高分屏 / Retina 标签页图标 | `./assets/favicon/favicon-64x64.png` |
| `apple-touch-icon.png` | `180×180` | iOS / macOS 桌面书签图标 | `./assets/favicon/apple-touch-icon.png` |
| `solaris-orbit-transparent.svg` | 矢量 | 透明源矢量备份 | `./assets/favicon/solaris-orbit-transparent.svg` |

---

## 3. 开发落地映射

1. **资源落盘**：将 `./assets/favicon/favicon-32x32.png`、`favicon-64x64.png`、`apple-touch-icon.png` 拷贝至仓库根目录 `public/`（Vite 构建时会自动复制至产物根目录，适配 `/` 与 `/projects/<slug>/` 所有多页路由）。
2. **`index.html` 引用替换**：移除原有的 `data:image/svg+xml` 内联 Favicon，替换为：

```html
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
<link rel="icon" type="image/png" sizes="64x64" href="/favicon-64x64.png" />
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
```

3. **归档同步**：里程碑 2 归档时，同步更新 `docs/design/brand/` 中的 Favicon 说明，移除原黑底圆角矩形变体描述。
