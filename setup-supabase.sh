#!/bin/bash

# Supabase 在线配置脚本
# 请按照步骤完成配置

echo "🚀 Supabase 在线配置脚本"
echo "=========================="

# 检查是否已安装 supabase CLI
if ! command -v supabase &> /dev/null; then
    echo "📦 安装 Supabase CLI..."
    npm install -g supabase
else
    echo "✅ Supabase CLI 已安装"
fi

echo ""
echo "📋 配置步骤："
echo "1. 访问 https://supabase.com 创建项目"
echo "2. 获取项目 URL 和 API 密钥"
echo "3. 创建 .env.local 文件"
echo "4. 运行数据库迁移"
echo ""

# 检查是否存在 .env.local
if [ ! -f ".env.local" ]; then
    echo "⚠️  请先创建 .env.local 文件"
    echo "   参考 SUPABASE_ONLINE_SETUP.md 中的配置步骤"
    echo ""
    echo "📝 .env.local 文件内容示例："
    echo "VITE_SUPABASE_URL=https://your-project-id.supabase.co"
    echo "VITE_SUPABASE_ANON_KEY=your-anon-key-here"
    echo "SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here"
    echo "DATABASE_PASSWORD=your-database-password"
    echo ""
else
    echo "✅ .env.local 文件已存在"
fi

echo ""
echo "🔧 下一步操作："
echo "1. 完成 Supabase 项目创建"
echo "2. 配置 .env.local 文件"
echo "3. 运行: npx supabase link --project-ref YOUR_PROJECT_ID"
echo "4. 运行: npx supabase db push"
echo "5. 重启开发服务器: npm run dev"
echo ""
echo "📖 详细步骤请参考: SUPABASE_ONLINE_SETUP.md"
