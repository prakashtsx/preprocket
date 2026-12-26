export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.2"
  }
  api: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      ensure_my_profile: {
        Args: {
          p_avatar_url: string
          p_display_name: string
          p_identity_updated_at: string
        }
        Returns: Json
      }
      my_coding_account: { Args: { p_command: Json }; Returns: Json }
      my_dsa: { Args: { p_change: Json }; Returns: Json }
      read_my_profile: { Args: Record<PropertyKey, never>; Returns: Json }
      update_my_profile: {
        Args: {
          p_bio: string
          p_education: string
          p_github_url: string
          p_institution: string
          p_linkedin_url: string
          p_location: string
          p_placement_goal: string
          p_revision: number
          p_skills: string[]
          p_target_companies: string[]
          p_time_zone: string
          p_username: string
          p_website_url: string
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  private: {
    Tables: {
      coding_accounts: {
        Row: {
          attempt_id: string | null
          attempted_at: string | null
          failed: boolean
          owner_id: string
          platform: string
          revision: string
          username: string | null
        }
        ComputedFields: never
        Insert: {
          attempt_id?: string | null
          attempted_at?: string | null
          failed?: boolean
          owner_id: string
          platform: string
          revision?: string
          username?: string | null
        }
        Update: {
          attempt_id?: string | null
          attempted_at?: string | null
          failed?: boolean
          owner_id?: string
          platform?: string
          revision?: string
          username?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "coding_accounts_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["clerk_user_id"]
          },
        ]
      }
      coding_activity: {
        Row: {
          day: string
          owner_id: string
          platform: string
          submissions: number
        }
        ComputedFields: never
        Insert: {
          day: string
          owner_id: string
          platform: string
          submissions: number
        }
        Update: {
          day?: string
          owner_id?: string
          platform?: string
          submissions?: number
        }
        Relationships: [
          {
            foreignKeyName: "coding_activity_owner_id_platform_fkey"
            columns: ["owner_id", "platform"]
            isOneToOne: false
            referencedRelation: "coding_snapshots"
            referencedColumns: ["owner_id", "platform"]
          },
        ]
      }
      coding_snapshots: {
        Row: {
          metrics: NonNullable<Json>
          owner_id: string
          platform: string
          synced_at: string
        }
        ComputedFields: never
        Insert: {
          metrics: NonNullable<Json>
          owner_id: string
          platform: string
          synced_at?: string
        }
        Update: {
          metrics?: NonNullable<Json>
          owner_id?: string
          platform?: string
          synced_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "coding_snapshots_owner_id_platform_fkey"
            columns: ["owner_id", "platform"]
            isOneToOne: true
            referencedRelation: "coding_accounts"
            referencedColumns: ["owner_id", "platform"]
          },
        ]
      }
      companies: {
        Row: {
          name: string
        }
        ComputedFields: never
        Insert: {
          name: string
        }
        Update: {
          name?: string
        }
        Relationships: []
      }
      dsa_activity: {
        Row: {
          occurred_at: string
          owner_id: string
          question_id: string
        }
        ComputedFields: never
        Insert: {
          occurred_at?: string
          owner_id?: string
          question_id: string
        }
        Update: {
          occurred_at?: string
          owner_id?: string
          question_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "dsa_activity_owner_id_question_id_fkey"
            columns: ["owner_id", "question_id"]
            isOneToOne: true
            referencedRelation: "dsa_progress"
            referencedColumns: ["owner_id", "question_id"]
          },
        ]
      }
      dsa_patterns: {
        Row: {
          name: string
        }
        ComputedFields: never
        Insert: {
          name: string
        }
        Update: {
          name?: string
        }
        Relationships: []
      }
      dsa_progress: {
        Row: {
          bookmarked: boolean
          completed_at: string | null
          note: string
          owner_id: string
          question_id: string
          revision: number
          revisit: boolean
        }
        ComputedFields: never
        Insert: {
          bookmarked?: boolean
          completed_at?: string | null
          note?: string
          owner_id?: string
          question_id: string
          revision?: number
          revisit?: boolean
        }
        Update: {
          bookmarked?: boolean
          completed_at?: string | null
          note?: string
          owner_id?: string
          question_id?: string
          revision?: number
          revisit?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "dsa_progress_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "dsa_questions"
            referencedColumns: ["id"]
          },
        ]
      }
      dsa_question_companies: {
        Row: {
          company: string
          question_id: string
        }
        ComputedFields: never
        Insert: {
          company: string
          question_id: string
        }
        Update: {
          company?: string
          question_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "dsa_question_companies_company_fkey"
            columns: ["company"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["name"]
          },
          {
            foreignKeyName: "dsa_question_companies_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "dsa_questions"
            referencedColumns: ["id"]
          },
        ]
      }
      dsa_question_patterns: {
        Row: {
          pattern: string
          question_id: string
        }
        ComputedFields: never
        Insert: {
          pattern: string
          question_id: string
        }
        Update: {
          pattern?: string
          question_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "dsa_question_patterns_pattern_fkey"
            columns: ["pattern"]
            isOneToOne: false
            referencedRelation: "dsa_patterns"
            referencedColumns: ["name"]
          },
          {
            foreignKeyName: "dsa_question_patterns_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "dsa_questions"
            referencedColumns: ["id"]
          },
        ]
      }
      dsa_question_topics: {
        Row: {
          display_order: number
          question_id: string
          topic: string
        }
        ComputedFields: never
        Insert: {
          display_order: number
          question_id: string
          topic: string
        }
        Update: {
          display_order?: number
          question_id?: string
          topic?: string
        }
        Relationships: [
          {
            foreignKeyName: "dsa_question_topics_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "dsa_questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dsa_question_topics_topic_fkey"
            columns: ["topic"]
            isOneToOne: false
            referencedRelation: "dsa_topics"
            referencedColumns: ["name"]
          },
        ]
      }
      dsa_questions: {
        Row: {
          difficulty: string
          gfg: string | null
          id: string
          leetcode: string | null
          title: string
          variant: string
        }
        ComputedFields: never
        Insert: {
          difficulty: string
          gfg?: string | null
          id: string
          leetcode?: string | null
          title: string
          variant?: string
        }
        Update: {
          difficulty?: string
          gfg?: string | null
          id?: string
          leetcode?: string | null
          title?: string
          variant?: string
        }
        Relationships: []
      }
      dsa_reviews: {
        Row: {
          owner_id: string
          question_id: string
          reviewed_on: string
        }
        ComputedFields: never
        Insert: {
          owner_id?: string
          question_id: string
          reviewed_on: string
        }
        Update: {
          owner_id?: string
          question_id?: string
          reviewed_on?: string
        }
        Relationships: [
          {
            foreignKeyName: "dsa_reviews_owner_id_question_id_fkey"
            columns: ["owner_id", "question_id"]
            isOneToOne: false
            referencedRelation: "dsa_progress"
            referencedColumns: ["owner_id", "question_id"]
          },
        ]
      }
      dsa_topics: {
        Row: {
          display_order: number
          name: string
        }
        ComputedFields: never
        Insert: {
          display_order: number
          name: string
        }
        Update: {
          display_order?: number
          name?: string
        }
        Relationships: []
      }
      external_achievements: {
        Row: {
          artwork: string | null
          earned_on: string | null
          external_id: string
          owner_id: string
          platform: string
          title: string
        }
        ComputedFields: never
        Insert: {
          artwork?: string | null
          earned_on?: string | null
          external_id: string
          owner_id: string
          platform: string
          title: string
        }
        Update: {
          artwork?: string | null
          earned_on?: string | null
          external_id?: string
          owner_id?: string
          platform?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "external_achievements_owner_id_platform_fkey"
            columns: ["owner_id", "platform"]
            isOneToOne: false
            referencedRelation: "coding_snapshots"
            referencedColumns: ["owner_id", "platform"]
          },
        ]
      }
      profile_access: {
        Row: {
          environment: string
          id: number
          issuer: string
          verifier: string
        }
        ComputedFields: never
        Insert: {
          environment: string
          id: number
          issuer: string
          verifier: string
        }
        Update: {
          environment?: string
          id?: number
          issuer?: string
          verifier?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          clerk_user_id: string
          created_at: string
          display_name: string | null
          education: string | null
          github_url: string | null
          identity_updated_at: string | null
          institution: string | null
          linkedin_url: string | null
          location: string | null
          placement_goal: string | null
          revision: number
          skills: string[]
          target_companies: string[]
          time_zone: string
          updated_at: string
          username: string | null
          visibility: string
          website_url: string | null
          project_profile: Json | null
        }
        ComputedFields: "project_profile"
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          clerk_user_id?: string
          created_at?: string
          display_name?: string | null
          education?: string | null
          github_url?: string | null
          identity_updated_at?: string | null
          institution?: string | null
          linkedin_url?: string | null
          location?: string | null
          placement_goal?: string | null
          revision?: number
          skills?: string[]
          target_companies?: string[]
          time_zone?: string
          updated_at?: string
          username?: string | null
          visibility?: string
          website_url?: string | null
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          clerk_user_id?: string
          created_at?: string
          display_name?: string | null
          education?: string | null
          github_url?: string | null
          identity_updated_at?: string | null
          institution?: string | null
          linkedin_url?: string | null
          location?: string | null
          placement_goal?: string | null
          revision?: number
          skills?: string[]
          target_companies?: string[]
          time_zone?: string
          updated_at?: string
          username?: string | null
          visibility?: string
          website_url?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      profile_allowed: { Args: Record<PropertyKey, never>; Returns: boolean }
      project_profile: {
        Args: {
          p: Omit<
            Database["private"]["Tables"]["profiles"]["Row"],
            Database["private"]["Tables"]["profiles"]["ComputedFields"]
          >
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  api: {
    Enums: {},
  },
  private: {
    Enums: {},
  },
} as const
