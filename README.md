# AI 小镇中文版

一个由 AI 角色自主生活、聊天和社交的像素风虚拟小镇。

本项目基于 [a16z-infra/ai-town](https://github.com/a16z-infra/ai-town) 进行中文化改造，界面、角色设定和对话提示均已适配中文，并使用本地 Ollama 运行 `qwen2.5:7b`，无需将对话内容发送给云端大模型。

![AI 小镇中文版界面](./docs/ai-town-zh.png)

## 主要改动

- 中文界面：标题、帮助、操作按钮、聊天面板和提示信息均已中文化。
- 中文对话：角色对话、记忆总结和行为提示词针对中文交流进行了调整。
- 本地模型：默认推荐使用 Ollama 的 `qwen2.5:7b` 生成对话。
- 三位原创角色：小镇初始化时创建格格、娟娟和青青。
- 本地后端：支持通过 Docker Compose 运行自托管 Convex、管理面板和前端。

## 小镇角色

| 角色 | 年龄与身份 | 性格与目标 |
| --- | --- | --- |
| 格格 | 28 岁，咖啡馆老板娘 | 开朗热情、爱说爱笑，喜欢八卦、美食和养花，希望咖啡馆成为全镇最温暖的角落。 |
| 娟娟 | 26 岁，画家 | 安静内向、善良敏锐，喜欢独处、画画和读书，希望有人能理解她的作品。 |
| 青青 | 17 岁，高中生 | 阳光好奇、热爱自然，梦想成为园艺师，想逛遍小镇并认识更多朋友。 |

角色的完整人设和行动目标位于 [`data/characters.ts`](./data/characters.ts)。

## 技术栈

- 前端：React、TypeScript、Vite、PixiJS、Tailwind CSS
- 游戏状态与后端：Convex
- 本地大语言模型：Ollama + `qwen2.5:7b`
- 向量嵌入：Ollama + `mxbai-embed-large`
- 本地服务编排：Docker Compose

## 本地启动

以下步骤适用于 Windows、macOS 和 Linux，推荐使用 Docker Compose 运行 Convex 服务。

### 1. 准备环境

请先安装：

- [Git](https://git-scm.com/)
- [Node.js 18 或更高版本](https://nodejs.org/)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [Ollama](https://ollama.com/)

克隆项目并安装依赖：

```bash
git clone https://github.com/wygggw/projects.git
cd projects
npm install
```

### 2. 下载并启动 Ollama 模型

```bash
ollama pull qwen2.5:7b
ollama pull mxbai-embed-large
ollama serve
```

如果 Ollama 桌面程序已经运行，执行 `ollama serve` 时提示端口被占用属于正常情况。

可以用下面的命令确认模型已准备好：

```bash
ollama list
```

### 3. 启动本地服务

```bash
docker compose up --build -d
```

服务启动后：

| 服务 | 地址 |
| --- | --- |
| AI 小镇前端 | <http://localhost:5173/ai-town> |
| Convex 后端 | <http://localhost:3210> |
| Convex HTTP API | <http://localhost:3211> |
| Convex 管理面板 | <http://localhost:6791> |

### 4. 配置自托管 Convex

生成本地管理密钥：

```bash
docker compose exec backend ./generate_admin_key.sh
```

在项目根目录创建 `.env.local`，填入生成的密钥：

```dotenv
CONVEX_SELF_HOSTED_ADMIN_KEY="这里填写生成的管理密钥"
CONVEX_SELF_HOSTED_URL="http://127.0.0.1:3210"
VITE_CONVEX_URL="http://127.0.0.1:3210"
VITE_CONVEX_SITE_URL="http://127.0.0.1:3211"
```

`.env.local` 已被 Git 忽略，请不要把真实管理密钥提交到仓库。

### 5. 配置本地模型

让 Docker 中的 Convex 后端访问宿主机上的 Ollama，并指定中文模型：

```bash
npx convex env set OLLAMA_HOST http://host.docker.internal:11434
npx convex env set OLLAMA_MODEL qwen2.5:7b
npx convex env set OLLAMA_EMBEDDING_MODEL mxbai-embed-large
```

如果 Convex 后端直接运行在宿主机上，将 `OLLAMA_HOST` 改为 `http://127.0.0.1:11434`。

### 6. 初始化小镇

首次运行时部署后端函数并创建三位角色：

```bash
npm run predev
```

开发期间如需持续同步后端代码，可以另开一个终端运行：

```bash
npm run dev:backend
```

完成后访问 <http://localhost:5173/ai-town>。

## 常用命令

```bash
# 查看容器状态
docker compose ps

# 查看服务日志
docker compose logs -f

# 停止服务
docker compose stop

# 重新启动服务
docker compose start

# 停止并删除容器（保留命名数据卷）
docker compose down

# 构建生产版本
npm run build

# 运行代码检查
npm run lint
```

## 自定义内容

| 内容 | 文件位置 |
| --- | --- |
| 角色名字、人设与目标 | [`data/characters.ts`](./data/characters.ts) |
| 中文首页与帮助内容 | [`src/App.tsx`](./src/App.tsx) |
| 对话提示词 | [`convex/agent/conversation.ts`](./convex/agent/conversation.ts) |
| 记忆总结提示词 | [`convex/agent/memory.ts`](./convex/agent/memory.ts) |
| 模型与嵌入配置 | [`convex/util/llm.ts`](./convex/util/llm.ts) |
| 地图数据 | [`data/gentle.ts`](./data/gentle.ts) |

修改角色配置后，如果本地数据库中已经存在旧角色，需要清理或重新初始化世界，新的角色信息才会出现在游戏中。

## 常见问题

### 页面可以打开，但角色不说话

确认 Ollama 正在运行，并检查模型是否存在：

```bash
ollama list
curl http://127.0.0.1:11434/api/tags
```

随后检查 Convex 日志：

```bash
npm run dev:backend
```

### Docker 中无法连接 Ollama

确认 `OLLAMA_HOST` 使用的是 `http://host.docker.internal:11434`，而不是容器内部的 `127.0.0.1`。

### 修改角色后仍显示旧名字

角色信息会保存到 Convex 数据库。仅修改源码不会自动覆盖已经创建的角色，需要重新初始化本地世界数据。

## 致谢与许可

本项目基于 [AI Town](https://github.com/a16z-infra/ai-town)，其灵感来自论文 [Generative Agents: Interactive Simulacra of Human Behavior](https://arxiv.org/abs/2304.03442)。感谢原项目作者、Convex、PixiJS 及相关开源素材贡献者。

项目沿用原仓库的 [MIT License](./LICENSE)。
