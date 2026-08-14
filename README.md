# 海剧智航 Demo

面向中国 AI 短剧制作与发行企业的全球发行决策 SaaS 比赛演示项目。

## 本地运行

```bash
npm run dev
```

打开 `http://localhost:4188`。

项目不依赖第三方前端框架或在线接口，可直接离线演示。页面数据均为比赛用途的模拟数据。

## 生产构建

```bash
npm run build
npm run preview
```

生产文件输出到 `dist/`。

## Cloudflare 部署

Cloudflare Pages 配置：

- Build command：`npm run build`
- Build output directory：`dist`
- Root directory：留空（仓库根目录）
- 环境变量：不需要

Cloudflare Workers 静态资源部署也已通过 `wrangler.jsonc` 配置。构建完成后可使用 Wrangler 发布 `dist/`。

## 推荐 3 分钟演示路径

1. 公开首页：30 秒说明目标用户、痛点与产品闭环。
2. 进入“市场机会雷达”：美国机会指数 88。
3. 进入“出海风险闸门”：点击扫描，发现两项高风险问题。
4. 进入“内容本土化实验室”：展示台词适配与爆款结构差距。
5. 进入“发行与投放决策”：解释 8 万元均衡预算方案。
6. 进入“海外运营驾驶舱”：查看 TikTok ROI 与第 4 集异常流失。
7. 以“AI决策中心”的下一部项目建议收尾。
