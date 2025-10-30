// Tutorial Types for Origami App
export interface Tutorial {
  id: string;
  work_id: string;
  title: string;
  description?: string;
  difficulty_level: number; // 1-5
  estimated_time?: number; // minutes
  materials?: string[];
  created_at: string;
  updated_at: string;
  steps?: TutorialStep[];
}

export interface TutorialStep {
  id: string;
  tutorial_id: string;
  step_number: number;
  title?: string;
  description?: string;
  image_url?: string; // 保持向后兼容，实际可以是图片或视频URL
  media_url?: string; // 新增：媒体URL（图片或视频）
  media_type?: 'image' | 'video'; // 新增：媒体类型
  created_at: string;
}

export interface CreateTutorialData {
  work_id: string;
  title: string;
  description?: string;
  difficulty_level: number;
  estimated_time?: number;
  materials?: string[];
  steps: CreateTutorialStepData[];
}

export interface CreateTutorialStepData {
  step_number: number;
  title?: string;
  description?: string;
  image_file?: File;
}

export interface TutorialFormData {
  title: string;
  description: string;
  difficulty_level: number;
  estimated_time: number;
  materials: string[];
  steps: TutorialStepFormData[];
}

export interface TutorialStepFormData {
  step_number: number;
  title: string;
  description: string;
  media_file: File | null; // 支持图片和视频
  media_preview: string | null;
  media_type: 'image' | 'video' | null; // 媒体类型
}
