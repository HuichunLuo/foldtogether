# Supabase 设置指南

## 方案一：本地开发（推荐）

### 1. 安装 Docker Desktop

下载并安装 Docker Desktop：
- macOS: https://docs.docker.com/desktop/mac/install/
- Windows: https://docs.docker.com/desktop/windows/install/
- Linux: https://docs.docker.com/desktop/linux/install/

### 2. 安装 Supabase CLI

```bash
# 使用 npx（推荐，无需全局安装）
npx supabase --version

# 或者全局安装（需要权限）
sudo npm install -g supabase
```

### 3. 启动本地 Supabase

```bash
# 在项目根目录运行
npx supabase start
```

### 4. 配置环境变量

创建 `.env.local` 文件：

```env
# Supabase Configuration
VITE_SUPABASE_URL=http://localhost:54321
VITE_SUPABASE_PUBLISHABLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0
```

## 方案二：使用在线 Supabase（无需本地安装）

### 1. 创建 Supabase 项目

1. 访问 https://supabase.com
2. 注册/登录账户
3. 创建新项目
4. 选择免费计划

### 2. 获取项目配置

在项目设置中找到：
- Project URL
- API Key (anon public)

### 3. 配置环境变量

创建 `.env.local` 文件：

```env
# Supabase Configuration
VITE_SUPABASE_URL=your-project-url
VITE_SUPABASE_PUBLISHABLE_KEY=your-anon-key
```

### 4. 运行数据库迁移

在 Supabase Dashboard 的 SQL Editor 中运行：

```sql
-- 创建 profiles 表
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  avatar_url TEXT,
  bio TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建 works 表
CREATE TABLE public.works (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  image_url TEXT NOT NULL,
  author_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  views INTEGER DEFAULT 0,
  tags TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 启用 RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.works ENABLE ROW LEVEL SECURITY;

-- 创建策略
CREATE POLICY "Profiles are viewable by everyone" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Works are viewable by everyone" ON public.works FOR SELECT USING (true);
CREATE POLICY "Authenticated users can create works" ON public.works FOR INSERT TO authenticated WITH CHECK (auth.uid() = author_id);
```

## 方案三：继续使用模拟数据

如果暂时不想配置 Supabase，应用会自动使用模拟数据，并显示提示信息。

## 验证设置

重启开发服务器：

```bash
npm run dev
```

访问 http://localhost:3001，如果 Supabase 连接成功，页面将显示真实数据；如果连接失败，将显示模拟数据并提示配置 Supabase。
