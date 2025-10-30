import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import BottomNavbar from "@/components/BottomNavbar";
import TutorialUpload from "@/components/TutorialUpload";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ArrowLeft, Upload as UploadIcon, Image as ImageIcon, X, CheckCircle, AlertCircle, BookOpen } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface UploadFormData {
  title: string;
  description: string;
  tags: string;
  image: File | null;
}

const Upload = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const { t } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [formData, setFormData] = useState<UploadFormData>({
    title: "",
    description: "",
    tags: "",
    image: null
  });
  
  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: "" });
  
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [showTutorialUpload, setShowTutorialUpload] = useState(false);
  const [uploadedWorkId, setUploadedWorkId] = useState<string | null>(null);

  // 处理文件选择
  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // 验证文件类型
      if (!file.type.startsWith('image/')) {
        setUploadStatus({ type: 'error', message: t('validation.image_required') });
        return;
      }
      
      // 验证文件大小 (5MB限制)
      if (file.size > 5 * 1024 * 1024) {
        setUploadStatus({ type: 'error', message: '图片大小不能超过5MB' });
        return;
      }
      
      setFormData(prev => ({ ...prev, image: file }));
      
      // 创建预览
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
      
      setUploadStatus({ type: null, message: "" });
    }
  };

  // 移除图片
  const removeImage = () => {
    setFormData(prev => ({ ...prev, image: null }));
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // 处理表单提交
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      setUploadStatus({ type: 'error', message: '请先登录' });
      return;
    }
    
    if (!formData.title.trim()) {
      setUploadStatus({ type: 'error', message: t('validation.title_required') });
      return;
    }
    
    if (!formData.image) {
      setUploadStatus({ type: 'error', message: '请选择作品图片' });
      return;
    }
    
    setUploading(true);
    setUploadStatus({ type: null, message: "" });
    
    try {
      // 1. 上传图片到Supabase Storage
      const fileExt = formData.image.name.split('.').pop();
      const fileName = `${user.id}-${Date.now()}.${fileExt}`;
      
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('origami-images')
        .upload(fileName, formData.image);
      
      if (uploadError) {
        throw uploadError;
      }
      
      // 2. 获取图片URL
      const { data: urlData } = supabase.storage
        .from('origami-images')
        .getPublicUrl(fileName);
      
      // 3. 保存作品数据到数据库
      const tagsArray = formData.tags
        .split(',')
        .map(tag => tag.trim())
        .filter(tag => tag.length > 0);
      
      const { data: insertData, error: insertError } = await supabase
        .from('works')
        .insert({
          title: formData.title.trim(),
          description: formData.description.trim() || null,
          image_url: urlData.publicUrl,
          author_id: user.id,
          tags: tagsArray.length > 0 ? tagsArray : null
        })
        .select();
      
      if (insertError) {
        throw insertError;
      }
      
      // 4. 成功
      setUploadStatus({ 
        type: 'success', 
        message: t('upload.upload_success') + ' ' + t('upload.tutorial_prompt') 
      });
      
      // 保存作品ID用于创建教程
      setUploadedWorkId(insertData[0].id);
      
    } catch (error: any) {
      console.error('Upload error:', error);
      setUploadStatus({ 
        type: 'error', 
        message: `上传失败: ${error.message}` 
      });
    } finally {
      setUploading(false);
    }
  };

  const handleTutorialComplete = () => {
    const workId = uploadedWorkId; // 保存作品ID
    setShowTutorialUpload(false);
    setUploadedWorkId(null);
    setUploadStatus({ type: null, message: "" });
    
    // 重置表单
    setFormData({
      title: "",
      description: "",
      tags: "",
      image: null
    });
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    
    toast.success("教程创建完成！");
  };

  const handleTutorialCancel = () => {
    setShowTutorialUpload(false);
    setUploadedWorkId(null);
    setUploadStatus({ type: null, message: "" });
    
    // 重置表单
    setFormData({
      title: "",
      description: "",
      tags: "",
      image: null
    });
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white">认证加载中...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-900 pb-16">
        <div className="px-4 py-4 border-b border-gray-700">
          <div className="flex items-center justify-between">
            <Button
              onClick={() => navigate("/")}
              variant="ghost"
              size="sm"
              className="text-gray-400 hover:text-white hover:bg-gray-800"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              {t('common.back_to_home')}
            </Button>
            <h1 className="text-lg font-semibold text-white">{t('upload.title')}</h1>
            <LanguageSwitcher />
            <div className="w-16"></div>
          </div>
        </div>
        
        <div className="container mx-auto px-4 py-6 max-w-3xl">
          <Card className="bg-gray-800 border-gray-700">
            <CardContent className="p-8 text-center">
              <AlertCircle className="w-16 h-16 mx-auto text-gray-400 mb-4" />
              <h2 className="text-xl text-white mb-2">{t('auth.login_required')}</h2>
              <p className="text-gray-400 mb-4">
                {t('auth.login_required')}
              </p>
              <Button
                onClick={() => navigate("/auth")}
                className="bg-primary hover:bg-primary/90"
              >
                去登录
              </Button>
            </CardContent>
          </Card>
        </div>
        
        <BottomNavbar />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 pb-16">
      {/* 顶部导航栏 */}
      <div className="px-4 py-4 border-b border-gray-700">
        <div className="flex items-center justify-between">
          <Button
            onClick={() => navigate("/")}
            variant="ghost"
            size="sm"
            className="text-gray-400 hover:text-white hover:bg-gray-800"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            返回首页
          </Button>
          <h1 className="text-lg font-semibold text-white">上传作品</h1>
          <div className="w-16"></div>
        </div>
      </div>

      {/* 上传表单 */}
      <div className="container mx-auto px-4 py-6 max-w-3xl">
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white">分享您的折纸作品</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* 状态提示 */}
              {uploadStatus.type && (
                <Alert className={uploadStatus.type === 'success' ? 'bg-green-900 border-green-700' : 'bg-red-900 border-red-700'}>
                  {uploadStatus.type === 'success' ? (
                    <CheckCircle className="h-4 w-4 text-green-300" />
                  ) : (
                    <AlertCircle className="h-4 w-4 text-red-300" />
                  )}
                  <AlertDescription className={uploadStatus.type === 'success' ? 'text-green-200' : 'text-red-200'}>
                    {uploadStatus.message}
                  </AlertDescription>
                </Alert>
              )}

              {/* 教程创建选项 */}
              {uploadStatus.type === 'success' && uploadedWorkId && (
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <Button
                      type="button"
                      onClick={() => setShowTutorialUpload(true)}
                      className="bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      <BookOpen className="w-4 h-4 mr-2" />
                      创建教程
                    </Button>
                    <Button
                      type="button"
                      onClick={handleTutorialCancel}
                      variant="outline"
                      className="bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600"
                    >
                      稍后创建
                    </Button>
                  </div>
                  <p className="text-sm text-gray-400">
                    为您的作品创建详细的折纸教程，帮助其他人学习制作方法
                  </p>
                </div>
              )}

              {/* 作品标题 */}
              <div className="space-y-2">
                <Label htmlFor="title" className="text-white">{t('upload.work_title')} *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  placeholder={t('upload.work_title_placeholder')}
                  className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                  required
                />
              </div>

              {/* 作品描述 */}
              <div className="space-y-2">
                <Label htmlFor="description" className="text-white">{t('upload.work_desc')}</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  placeholder={t('upload.work_desc_placeholder')}
                  className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                  rows={4}
                />
              </div>

              {/* 标签 */}
              <div className="space-y-2">
                <Label htmlFor="tags" className="text-white">{t('work.tags')}</Label>
                <Input
                  id="tags"
                  value={formData.tags}
                  onChange={(e) => setFormData(prev => ({ ...prev, tags: e.target.value }))}
                  placeholder={t('upload.tags_placeholder')}
                  className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                />
                <p className="text-sm text-gray-400">{t('upload.tags_help')}</p>
              </div>

              {/* 图片上传 */}
              <div className="space-y-2">
                <Label className="text-white">{t('upload.work_image')} *</Label>
                
                {!imagePreview ? (
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-gray-600 rounded-lg p-8 text-center cursor-pointer hover:border-gray-500 transition-colors bg-gray-700/30"
                  >
                    <ImageIcon className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                    <p className="text-gray-400 mb-2">{t('upload.select_image')}</p>
                    <p className="text-sm text-gray-500">{t('upload.image_format_help')}</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="relative group">
                      <div className="relative w-full max-h-96 overflow-hidden rounded-lg border border-gray-600 bg-gray-700/50">
                        <img
                          src={imagePreview}
                          alt="预览"
                          className="w-full h-auto max-h-96 object-contain"
                        />
                      </div>
                      <Button
                        type="button"
                        onClick={removeImage}
                        size="icon"
                        variant="destructive"
                        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-400">
                      <span>图片预览</span>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => fileInputRef.current?.click()}
                        className="text-gray-400 border-gray-600 hover:bg-gray-700"
                      >
                        重新选择
                      </Button>
                    </div>
                  </div>
                )}
                
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />
              </div>

              {/* 提交按钮 */}
              <Button
                type="submit"
                disabled={uploading}
                className="w-full bg-primary hover:bg-primary/90"
              >
                {uploading ? (
                  <>
                    <UploadIcon className="w-4 h-4 mr-2 animate-spin" />
                    上传中...
                  </>
                ) : (
                  <>
                    <UploadIcon className="w-4 h-4 mr-2" />
                    {t('common.upload')}
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* 教程上传组件 */}
        {showTutorialUpload && uploadedWorkId && (
          <div className="mt-6">
            <TutorialUpload
              workId={uploadedWorkId}
              onComplete={handleTutorialComplete}
              onCancel={handleTutorialCancel}
            />
          </div>
        )}
      </div>

      <BottomNavbar />
    </div>
  );
};

export default Upload;