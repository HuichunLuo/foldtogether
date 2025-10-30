# 🔧 Supabase 在线配置步骤

## 📋 **第1步: 创建Supabase项目**

### **1.1 访问Supabase**
- 打开 https://supabase.com
- 点击 "Start your project" 或 "Sign up"

### **1.2 注册/登录**
- 推荐使用 GitHub 账号登录
- 或使用邮箱注册

### **1.3 创建新项目**
- 点击 "New Project"
- 选择组织（或创建新组织）
- 填写项目信息：
  - **Name**: `origami-where-art-flew`
  - **Database Password**: 生成强密码（保存好！）
  - **Region**: 选择离您最近的区域（如 Asia Pacific）

### **1.4 等待项目创建**
- 通常需要 1-2 分钟
- 项目创建完成后会显示仪表板

---

## 🔑 **第2步: 获取API密钥**

项目创建完成后，在仪表板左侧菜单找到：

### **2.1 项目设置**
- 点击 "Settings" → "API"
- 复制以下信息：

```
Project URL: https://your-project-id.supabase.co
anon public: eyJ... (用于客户端)
service_role: eyJ... (用于服务器端，保密！)
```

---

## ⚙️ **第3步: 配置环境变量**

### **3.1 创建环境变量文件**
在项目根目录创建 `.env.local` 文件：

```bash
# Supabase 配置
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
DATABASE_PASSWORD=your-database-password
```

### **3.2 替换实际值**
- 将 `your-project-id` 替换为您的项目ID
- 将 `your-anon-key-here` 替换为您的匿名密钥
- 将 `your-service-role-key-here` 替换为您的服务密钥
- 将 `your-database-password` 替换为您的数据库密码

---

## 🗄️ **第4步: 运行数据库迁移**

### **4.1 安装Supabase CLI**
```bash
npm install -g supabase
```

### **4.2 初始化Supabase**
```bash
npx supabase init
```

### **4.3 链接到在线项目**
```bash
npx supabase link --project-ref your-project-id
```

### **4.4 运行迁移**
```bash
npx supabase db push
```

---

## 🧪 **第5步: 测试连接**

### **5.1 重启开发服务器**
```bash
npm run dev
```

### **5.2 检查连接状态**
- 访问首页，查看是否有Supabase状态提示
- 检查浏览器控制台是否有连接错误

---

## ✅ **配置完成检查清单**

- [ ] Supabase项目已创建
- [ ] API密钥已获取
- [ ] 环境变量已配置
- [ ] 数据库迁移已运行
- [ ] 开发服务器已重启
- [ ] 连接状态正常

---

## 🚨 **常见问题**

### **问题1: 环境变量不生效**
**解决方案**: 确保文件名为 `.env.local` 并重启开发服务器

### **问题2: 数据库连接失败**
**解决方案**: 检查API密钥是否正确，项目URL是否正确

### **问题3: 迁移失败**
**解决方案**: 检查数据库密码是否正确，网络连接是否正常

---

## 📞 **需要帮助？**

如果在配置过程中遇到问题，请告诉我：
1. 您在哪一步遇到了问题？
2. 具体的错误信息是什么？
3. 浏览器控制台是否有错误？

我会帮您解决！🔧✨
