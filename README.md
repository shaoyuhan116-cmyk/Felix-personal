# Felix-personal

张凡的个人成长型简历网站（ZF Personal OS V1.0）。记录机械设计制造及其自动化、Python 与 AI 的学习探索。网站由本人提出设计方向，使用 AI 辅助开发。

**[打开在线简历](https://zhangfan-personal-os.vercel.app/)**

## 本地运行

需要 Node.js 20.9 或更高版本。在仓库目录执行：

```sh
npm ci
npm run dev
```

打开终端显示的地址（默认 http://localhost:3000）。

## 构建与部署

```sh
npm run build
npm run preview
```

`out/` 是可部署的静态网站。预览地址默认是 http://127.0.0.1:4173。预览服务只监听本机；部署到服务器时，用静态站点服务托管 `out/`。

个人资料和项目列表在 `data/profile.ts`。仓库不包含构建产物、开发工具包或环境配置。
