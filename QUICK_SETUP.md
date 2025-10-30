# 快速配置 Supabase 进行实际注册登录

## 🚀 方案一：在线 Supabase（推荐，5分钟完成）

### 1. 创建 Supabase 项目
1. 访问 https://supabase.com
2. 点击 "Start your project"
3. 使用 GitHub 或邮箱注册
4. 创建新项目，选择免费计划
5. 选择地区（建议选择离您最近的）

### 2. 获取配置信息
在项目 Dashboard 中：
1. 点击左侧 "Settings" → "API"
2. 复制 "Project URL"
3. 复制 "anon public" 密钥

### 3. 创建环境变量文件
在项目根目录创建 `.env.local` 文件：

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-anon-key-here
```

### 4. 设置数据库
在 Supabase Dashboard 的 "SQL Editor" 中运行：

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
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
```

### 5. 重启开发服务器
```bash
npm run dev
```

## 🔧 方案二：本地 Supabase（需要 Docker）

### 1. 安装 Docker Desktop
- macOS: https://docs.docker.com/desktop/mac/install/
- Windows: https://docs.docker.com/desktop/windows/install/

### 2. 启动本地 Supabase
```bash
npx supabase start
```

### 3. 创建环境变量文件
```env
VITE_SUPABASE_URL=http://localhost:54321
VITE_SUPABASE_PUBLISHABLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0
```

## 🎮 方案三：继续使用模拟数据

如果暂时不想配置 Supabase：
- 应用会自动使用模拟数据
- 注册登录功能会显示成功提示
- 数据存储在浏览器 localStorage 中
- 适合测试和演示

## ✅ 验证配置

配置完成后，访问 http://localhost:3001：
- 如果 Supabase 连接成功：显示真实数据
- 如果连接失败：显示模拟数据和配置提示

## 🎯 推荐流程

1. **立即体验**：使用方案三测试所有功能
2. **正式使用**：配置方案一的在线 Supabase
3. **开发调试**：使用方案二的本地 Supabase
