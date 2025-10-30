import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { 
  Edit, 
  Trash2, 
  Upload, 
  Image as ImageIcon, 
  Video,
  Clock, 
  Star,
  X,
  ArrowUp,
  ArrowDown,
  Loader2,
  Save,
  Plus
} from "lucide-react";
import { TutorialFormData, TutorialStepFormData } from "@/types/tutorial";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

interface TutorialEditProps {
  workId: string;
  tutorialId: string;
  onComplete: () => void;
  onCancel: () => void;
}

const TutorialEdit = ({ workId, tutorialId, onComplete, onCancel }: TutorialEditProps) => {
  const { toast } = useToast();
  const { user } = useAuth();
  const [formData, setFormData] = useState<TutorialFormData>({
    title: "",
    description: "",
    difficulty_level: 1,
    estimated_time: 30,
    materials: [],
    steps: []
  });
  const [newMaterial, setNewMaterial] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [loading, setLoading] = useState(true);

  // 加载现有教程数据
  useEffect(() => {
    loadTutorialData();
  }, [tutorialId]);

  const loadTutorialData = async () => {
    try {
      setLoading(true);
      
      // 获取教程基本信息
      const { data: tutorialData, error: tutorialError } = await supabase
        .from('tutorials')
        .select('*')
        .eq('id', tutorialId)
        .single();

      if (tutorialError) {
        throw tutorialError;
      }

      // 获取教程步骤
      const { data: stepsData, error: stepsError } = await supabase
        .from('tutorial_steps')
        .select('*')
        .eq('tutorial_id', tutorialId)
        .order('step_number');

      if (stepsError) {
        throw stepsError;
      }

      // 转换数据格式
      const steps: TutorialStepFormData[] = (stepsData || []).map(step => {
        // 检测现有URL是图片还是视频（通过文件扩展名）
        const url = step.image_url || '';
        const isVideo = /\.(mp4|webm|ogg|mov|avi)(\?|$)/i.test(url);
        return {
          step_number: step.step_number,
          title: step.title || "",
          description: step.description || "",
          media_file: null,
          media_preview: url || null,
          media_type: url ? (isVideo ? 'video' : 'image') : null
        };
      });

      setFormData({
        title: tutorialData.title || "",
        description: tutorialData.description || "",
        difficulty_level: tutorialData.difficulty_level || 1,
        estimated_time: tutorialData.estimated_time || 30,
        materials: tutorialData.materials || [],
        steps: steps
      });

    } catch (error: any) {
      console.error("Error loading tutorial data:", error);
      toast({
        title: "加载失败",
        description: error.message || "无法加载教程数据",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

      const addStep = () => {
        const newStep: TutorialStepFormData = {
          step_number: formData.steps.length + 1,
          title: "",
          description: "",
          media_file: null,
          media_preview: null,
          media_type: null
        };
        setFormData(prev => ({
          ...prev,
          steps: [...prev.steps, newStep]
        }));
      };

  const removeStep = (stepNumber: number) => {
    setFormData(prev => ({
      ...prev,
      steps: prev.steps
        .filter(step => step.step_number !== stepNumber)
        .map((step, index) => ({ ...step, step_number: index + 1 }))
    }));
  };

  const moveStepUp = (stepNumber: number) => {
    if (stepNumber <= 1) return;
    
    setFormData(prev => {
      const newSteps = [...prev.steps];
      const currentIndex = stepNumber - 1;
      const targetIndex = stepNumber - 2;
      
      [newSteps[currentIndex], newSteps[targetIndex]] = [newSteps[targetIndex], newSteps[currentIndex]];
      
      return {
        ...prev,
        steps: newSteps.map((step, index) => ({ ...step, step_number: index + 1 }))
      };
    });
  };

  const moveStepDown = (stepNumber: number) => {
    if (stepNumber >= formData.steps.length) return;
    
    setFormData(prev => {
      const newSteps = [...prev.steps];
      const currentIndex = stepNumber - 1;
      const targetIndex = stepNumber;
      
      [newSteps[currentIndex], newSteps[targetIndex]] = [newSteps[targetIndex], newSteps[currentIndex]];
      
      return {
        ...prev,
        steps: newSteps.map((step, index) => ({ ...step, step_number: index + 1 }))
      };
    });
  };

  const updateStep = (stepNumber: number, field: keyof TutorialStepFormData, value: any) => {
    setFormData(prev => ({
      ...prev,
      steps: prev.steps.map(step => 
        step.step_number === stepNumber 
          ? { ...step, [field]: value }
          : step
      )
    }));
  };

  const handleStepMediaChange = (stepNumber: number, file: File) => {
    // 检测文件类型
    const fileType = file.type.startsWith('video/') ? 'video' : 'image';
    const reader = new FileReader();
    reader.onloadend = () => {
      updateStep(stepNumber, 'media_file', file);
      updateStep(stepNumber, 'media_preview', reader.result as string);
      updateStep(stepNumber, 'media_type', fileType);
    };
    reader.readAsDataURL(file);
  };

  const addMaterial = () => {
    if (newMaterial.trim() && !formData.materials.includes(newMaterial.trim())) {
      setFormData(prev => ({
        ...prev,
        materials: [...prev.materials, newMaterial.trim()]
      }));
      setNewMaterial("");
    }
  };

  const removeMaterial = (material: string) => {
    setFormData(prev => ({
      ...prev,
      materials: prev.materials.filter(m => m !== material)
    }));
  };

  const handleSubmit = async () => {
    if (!user) {
      toast({
        title: "请先登录",
        variant: "destructive"
      });
      return;
    }

    if (!formData.title.trim()) {
      toast({
        title: "请填写教程标题",
        variant: "destructive"
      });
      return;
    }

    if (formData.steps.length === 0) {
      toast({
        title: "请至少添加一个步骤",
        variant: "destructive"
      });
      return;
    }

    setUploading(true);
    setUploadProgress(0);

    try {
      console.log("开始更新教程:", { tutorialId, formData });

      // 1. 更新教程基本信息
      const { error: tutorialError } = await supabase
        .from('tutorials')
        .update({
          title: formData.title.trim(),
          content: formData.description.trim() || formData.title.trim(),
          description: formData.description.trim() || null,
          difficulty_level: formData.difficulty_level,
          estimated_time: formData.estimated_time || null,
          materials: formData.materials.length > 0 ? formData.materials : null,
          updated_at: new Date().toISOString()
        })
        .eq('id', tutorialId);

      if (tutorialError) {
        throw tutorialError;
      }

      console.log("教程基本信息更新成功");
      setUploadProgress(20);

      // 2. 删除现有步骤
      const { error: deleteStepsError } = await supabase
        .from('tutorial_steps')
        .delete()
        .eq('tutorial_id', tutorialId);

      if (deleteStepsError) {
        console.warn("删除现有步骤失败:", deleteStepsError);
        // 继续执行，不中断流程
      }

      setUploadProgress(40);

      // 3. 上传新步骤媒体文件（图片或视频）并创建步骤记录
      const stepsToCreate = [];

      for (let i = 0; i < formData.steps.length; i++) {
        const step = formData.steps[i];
        let mediaUrl = step.media_preview; // 使用现有媒体URL

        // 如果有新上传的媒体文件，则上传
        if (step.media_file) {
          try {
            const fileExt = step.media_file.name.split('.').pop();
            const mediaType = step.media_type || (step.media_file.type.startsWith('video/') ? 'video' : 'image');
            const folder = mediaType === 'video' ? 'videos' : 'images';
            const fileName = `tutorials/${tutorialId}/${folder}/step-${step.step_number}-${Date.now()}.${fileExt}`;
            
            const { data: uploadData, error: uploadError } = await supabase.storage
              .from('origami-images')
              .upload(fileName, step.media_file);

            if (uploadError) {
              console.warn(`步骤 ${step.step_number} 媒体文件上传失败:`, uploadError);
            } else {
              const { data: urlData } = supabase.storage
                .from('origami-images')
                .getPublicUrl(fileName);
              mediaUrl = urlData.publicUrl;
            }
          } catch (error) {
            console.warn(`步骤 ${step.step_number} 媒体文件上传失败:`, error);
          }
        }

        // 准备步骤数据
        stepsToCreate.push({
          tutorial_id: tutorialId,
          step_number: step.step_number,
          title: step.title.trim() || null,
          description: step.description.trim() || null,
          image_url: mediaUrl // 保持向后兼容，使用image_url字段存储媒体URL
        });

        setUploadProgress(40 + (i + 1) * 50 / formData.steps.length);
      }

      // 4. 批量创建新步骤记录
      if (stepsToCreate.length > 0) {
        const { error: stepsError } = await supabase
          .from('tutorial_steps')
          .insert(stepsToCreate);

        if (stepsError) {
          throw stepsError;
        }
      }

      setUploadProgress(100);

      toast({
        title: "教程更新成功！",
        description: "您的折纸教程已成功更新。"
      });
      
      onComplete();
    } catch (error: any) {
      console.error("教程更新失败:", error);
      toast({
        title: "更新失败",
        description: error.message || "教程更新过程中发生错误",
        variant: "destructive"
      });
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-center py-8">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
              <span className="ml-2 text-white">加载教程数据中...</span>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card className="bg-gray-800 border-gray-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Edit className="w-5 h-5" />
            编辑折纸教程
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* 基本信息 */}
          <div className="space-y-4">
            <div>
              <Label htmlFor="title" className="text-white">教程标题 *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                placeholder="例如：千纸鹤制作教程"
                className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
              />
            </div>

            <div>
              <Label htmlFor="description" className="text-white">教程描述</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                placeholder="简要描述这个教程的特点和适用人群..."
                className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-white">难度等级</Label>
                <Select
                  value={formData.difficulty_level.toString()}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, difficulty_level: parseInt(value) }))}
                >
                  <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-600">
                    {[1, 2, 3, 4, 5].map(level => (
                      <SelectItem key={level} value={level.toString()} className="text-white">
                        <div className="flex items-center gap-2">
                          {Array.from({ length: level }).map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          ))}
                          {Array.from({ length: 5 - level }).map((_, i) => (
                            <Star key={i} className="w-3 h-3 text-gray-500" />
                          ))}
                          <span className="ml-2">等级 {level}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-white flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  预计时间（分钟）
                </Label>
                <Input
                  type="number"
                  value={formData.estimated_time}
                  onChange={(e) => setFormData(prev => ({ ...prev, estimated_time: parseInt(e.target.value) || 0 }))}
                  className="bg-gray-700 border-gray-600 text-white"
                  min="1"
                />
              </div>
            </div>

            {/* 所需材料 */}
            <div>
              <Label className="text-white">所需材料</Label>
              <div className="space-y-2">
                <div className="flex gap-2">
                  <Input
                    value={newMaterial}
                    onChange={(e) => setNewMaterial(e.target.value)}
                    placeholder="添加材料，如：正方形纸张"
                    className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addMaterial())}
                  />
                  <Button
                    type="button"
                    onClick={addMaterial}
                    size="sm"
                    className="bg-primary hover:bg-primary/90"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                {formData.materials.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {formData.materials.map((material, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="bg-gray-700 text-gray-300 flex items-center gap-1"
                      >
                        {material}
                        <X
                          className="w-3 h-3 cursor-pointer hover:text-red-400"
                          onClick={() => removeMaterial(material)}
                        />
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 教程步骤 */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-white text-lg">教程步骤</Label>
              <Button
                type="button"
                onClick={addStep}
                size="sm"
                className="bg-primary hover:bg-primary/90"
              >
                <Plus className="w-4 h-4 mr-1" />
                添加步骤
              </Button>
            </div>

            {formData.steps.map((step) => (
              <Card key={step.step_number} className="bg-gray-700 border-gray-600">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-white font-medium">步骤 {step.step_number}</h4>
                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => moveStepUp(step.step_number)}
                        disabled={step.step_number === 1}
                        className="text-gray-400 hover:text-white"
                      >
                        <ArrowUp className="w-4 h-4" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => moveStepDown(step.step_number)}
                        disabled={step.step_number === formData.steps.length}
                        className="text-gray-400 hover:text-white"
                      >
                        <ArrowDown className="w-4 h-4" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeStep(step.step_number)}
                        className="text-red-400 hover:text-red-300"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label className="text-gray-300">步骤标题</Label>
                      <Input
                        value={step.title}
                        onChange={(e) => updateStep(step.step_number, 'title', e.target.value)}
                        placeholder="例如：折叠对角线"
                        className="bg-gray-600 border-gray-500 text-white placeholder-gray-400"
                      />
                    </div>

                    <div>
                      <Label className="text-gray-300">步骤描述</Label>
                      <Textarea
                        value={step.description}
                        onChange={(e) => updateStep(step.step_number, 'description', e.target.value)}
                        placeholder="详细描述这个步骤的操作方法..."
                        className="bg-gray-600 border-gray-500 text-white placeholder-gray-400"
                        rows={3}
                      />
                    </div>

                    <div>
                      <Label className="text-gray-300">步骤媒体（图片或视频）</Label>
                      {step.media_preview ? (
                        <div className="relative">
                          {step.media_type === 'video' ? (
                            <video
                              src={step.media_preview}
                              controls
                              className="w-full max-h-64 object-contain rounded-lg border border-gray-500"
                            >
                              您的浏览器不支持视频播放
                            </video>
                          ) : (
                            <img
                              src={step.media_preview}
                              alt={`步骤 ${step.step_number}`}
                              className="w-full max-h-48 object-contain rounded-lg border border-gray-500"
                            />
                          )}
                          <div className="absolute top-2 right-2 flex gap-2">
                            <Button
                              type="button"
                              variant="destructive"
                              size="sm"
                              onClick={() => {
                                updateStep(step.step_number, 'media_file', null);
                                updateStep(step.step_number, 'media_preview', null);
                                updateStep(step.step_number, 'media_type', null);
                              }}
                            >
                              <X className="w-4 h-4" />
                            </Button>
                            <Button
                              type="button"
                              variant="secondary"
                              size="sm"
                              onClick={() => {
                                const input = document.createElement('input');
                                input.type = 'file';
                                input.accept = 'image/*,video/*';
                                input.onchange = (e) => {
                                  const file = (e.target as HTMLInputElement).files?.[0];
                                  if (file) {
                                    // 检查文件大小
                                    const maxSize = file.type.startsWith('video/') ? 50 * 1024 * 1024 : 5 * 1024 * 1024;
                                    if (file.size > maxSize) {
                                      toast({
                                        title: "文件过大",
                                        description: file.type.startsWith('video/') 
                                          ? "视频文件不能超过50MB" 
                                          : "图片文件不能超过5MB",
                                        variant: "destructive"
                                      });
                                      return;
                                    }
                                    handleStepMediaChange(step.step_number, file);
                                  }
                                };
                                input.click();
                              }}
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <div
                          className="border-2 border-dashed border-gray-500 rounded-lg p-4 text-center cursor-pointer hover:border-gray-400 transition-colors"
                          onClick={() => {
                            const input = document.createElement('input');
                            input.type = 'file';
                            input.accept = 'image/*,video/*';
                            input.onchange = (e) => {
                              const file = (e.target as HTMLInputElement).files?.[0];
                              if (file) {
                                // 检查文件大小
                                const maxSize = file.type.startsWith('video/') ? 50 * 1024 * 1024 : 5 * 1024 * 1024;
                                if (file.size > maxSize) {
                                  toast({
                                    title: "文件过大",
                                    description: file.type.startsWith('video/') 
                                      ? "视频文件不能超过50MB" 
                                      : "图片文件不能超过5MB",
                                    variant: "destructive"
                                  });
                                  return;
                                }
                                handleStepMediaChange(step.step_number, file);
                              }
                            };
                            input.click();
                          }}
                        >
                          <div className="flex items-center justify-center gap-2 mb-2">
                            <ImageIcon className="w-6 h-6 text-gray-400" />
                            <span className="text-gray-400">或</span>
                            <Video className="w-6 h-6 text-gray-400" />
                          </div>
                          <p className="text-gray-400 text-sm">点击上传图片或视频</p>
                          <p className="text-gray-500 text-xs mt-1">图片最大5MB，视频最大50MB</p>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* 操作按钮 */}
          <div className="flex gap-4 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              disabled={uploading}
              className="flex-1 bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600"
            >
              取消
            </Button>
            <Button
              type="button"
              onClick={handleSubmit}
              disabled={uploading || !formData.title.trim() || formData.steps.length === 0}
              className="flex-1 bg-primary hover:bg-primary/90"
            >
              {uploading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  更新中... ({uploadProgress}%)
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  保存更改
                </>
              )}
            </Button>
          </div>

          {/* 上传进度条 */}
          {uploading && uploadProgress > 0 && (
            <div className="w-full bg-gray-700 rounded-full h-2.5">
              <div
                className="bg-primary h-2.5 rounded-full transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              ></div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default TutorialEdit;
