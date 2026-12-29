export type ProjectStatus = "draft" | "published" | "archived";

export type ProjectCategory =
  | "fullstack"
  | "backend"
  | "frontend"
  | "mobile"
  | "opensource";

export type ContactMessageStatus = "unread" | "read" | "replied" | "archived";

export type ContactMessageTopic = "fulltime" | "project" | "consulting" | "general";

export interface ContactMessageRow {
  id: string;
  receipt_code: string;
  sender_name: string;
  sender_email: string;
  company: string | null;
  topic: ContactMessageTopic;
  message: string;
  locale: "en" | "id";
  status: ContactMessageStatus;
  email_delivered: boolean;
  created_at: string;
  updated_at: string;
}

export interface ImpactMetric {
  value: string;
  label_en: string;
  label_id: string;
}

export interface ProjectRow {
  id: string;
  slug: string;
  status: ProjectStatus;
  category: ProjectCategory;
  is_featured: boolean;
  sort_order: number;
  year: number;
  title_en: string;
  title_id: string;
  summary_en: string;
  summary_id: string;
  role_en: string;
  role_id: string;
  problem_en: string | null;
  problem_id: string | null;
  solution_en: string | null;
  solution_id: string | null;
  content_md_en: string;
  content_md_id: string;
  impact_metrics: ImpactMetric[];
  tech_stack: string[];
  cover_url: string | null;
  cover_storage_path: string | null;
  cover_alt_en: string;
  cover_alt_id: string;
  live_url: string | null;
  repo_url: string | null;
  seo_title_en: string | null;
  seo_title_id: string | null;
  seo_description_en: string | null;
  seo_description_id: string | null;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface ProjectImageRow {
  id: string;
  project_id: string;
  url: string;
  storage_path: string;
  alt_en: string;
  alt_id: string;
  caption_en: string | null;
  caption_id: string | null;
  sort_order: number;
  created_at: string;
}

export interface ProjectWithImages extends ProjectRow {
  project_images: ProjectImageRow[];
}

export interface SiteSettingsRow {
  id: boolean;
  is_open_to_work: boolean;
  availability_en: string;
  availability_id: string;
  email: string;
  linkedin_url: string | null;
  github_url: string | null;
  cv_url_en: string | null;
  cv_storage_path_en: string | null;
  cv_url_id: string | null;
  cv_storage_path_id: string | null;
  updated_at: string;
}

export interface Database {
  public: {
    Tables: {
      projects: {
        Row: ProjectRow;
        Insert: Partial<ProjectRow> &
          Pick<
            ProjectRow,
            "slug" | "title_en" | "title_id" | "summary_en" | "summary_id"
          >;
        Update: Partial<ProjectRow>;
        Relationships: [];
      };
      project_images: {
        Row: ProjectImageRow;
        Insert: Omit<ProjectImageRow, "id" | "created_at"> & {
          id?: string;
          created_at?: string;
        };
        Update: Partial<ProjectImageRow>;
        Relationships: [
          {
            foreignKeyName: "project_images_project_id_fkey";
            columns: ["project_id"];
            isOneToOne: false;
            referencedRelation: "projects";
            referencedColumns: ["id"];
          }
        ];
      };
      site_settings: {
        Row: SiteSettingsRow;
        Insert: Partial<SiteSettingsRow>;
        Update: Partial<SiteSettingsRow>;
        Relationships: [];
      };
      contact_messages: {
        Row: ContactMessageRow;
        Insert: Omit<
          ContactMessageRow,
          "id" | "status" | "email_delivered" | "created_at" | "updated_at"
        > & {
          id?: string;
          status?: ContactMessageStatus;
          email_delivered?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<ContactMessageRow>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      project_status: ProjectStatus;
      project_category: ProjectCategory;
      contact_message_status: ContactMessageStatus;
    };
    CompositeTypes: Record<string, never>;
  };
}
