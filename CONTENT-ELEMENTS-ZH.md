# REKA 攻略站内容元素与 URL 规划

## 游戏类型判断

REKA 属于女巫题材的探索、建造、制作、任务选择型 Early Access 游戏。攻略站不能只做百科词条，也不能只写新手心得。它需要同时解决三类需求：

- 新手推进：我现在该做什么，哪些东西不要乱花。
- 系统查询：材料在哪里，配方怎么记，房子怎么建，动物有什么用。
- 卡点排障：任务不推进、进不了下一区域、建造部件异常、成就条件不清楚。

## 必须包含的内容板块

| 板块 | 用户需求 | URL |
| --- | --- | --- |
| 新手指南 | 第一小时路线、常见错误、低剧透推进 | `/guides/beginner-guide.html` |
| 小屋建造 | 行走小屋布局、收纳、楼梯、扩建、装饰 | `/guides/hut-building.html` |
| 制作与资源 | 材料来源、保留优先级、配方字段、补丁验证 | `/guides/crafting-and-resources.html` |
| 任务与选择 | NPC 目标、任务道具、选择后果、剧透控制 | `/guides/quests-and-choices.html` |
| 地图探索 | 村庄、森林路线、地标、隐藏容器、资源循环 | `/guides/map-and-exploration.html` |
| 动物与伙伴 | 动物位置、互动方式、产出或任务关联 | `/guides/animals-and-companions.html` |
| 成就 | 条件、错过风险、收尾路线、Steam 名称验证 | `/guides/achievements.html` |
| 排障 | 卡任务、建造问题、区域门槛、资源不刷新 | `/guides/troubleshooting.html` |
| Early Access 更新 | 补丁记录、受影响页面、重新验证清单 | `/guides/early-access-updates.html` |

## 高质量 URL 原则

- 一个 URL 对应一个明确搜索意图，不把“任务、资源、成就、地图”混在同一页。
- 每页必须有短答案、表格或清单、内部链接、更新时间。
- 不编造未验证的具体任务名、道具名、坐标或成就条件。
- Early Access 内容必须保留“last verified”日期和来源链接。
- 任务页采用“低剧透步骤 + 折叠剧透后果”的结构。

## 当前已补齐内容

- 首页新增 URL 信息架构表。
- 新增 9 个真实可访问攻略 URL。
- 新增 `sitemap.xml` 和 `robots.txt`。
- 新增 Early Access 更新页，用于后续补丁维护。

## 后续扩展建议

当有实测数据后，再拆出更细页面：

- `/guides/resources/mushrooms.html`
- `/guides/resources/building-materials.html`
- `/guides/recipes/cooking.html`
- `/guides/recipes/decor.html`
- `/guides/quests/[quest-slug].html`
- `/guides/builds/starter-hut-layout.html`
