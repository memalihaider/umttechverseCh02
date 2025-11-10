export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      audit_logs: {
        Row: {
          id: number
          actor_id: string | null
          action: string
          payload: Json | null
          created_at: string
        }
        Insert: {
          id?: number
          actor_id?: string | null
          action: string
          payload?: Json | null
          created_at?: string
        }
        Update: {
          id?: number
          actor_id?: string | null
          action?: string
          payload?: Json | null
          created_at?: string
        }
      }
      certificates: {
        Row: {
          id: number
          registration_id: number
          file_url: string
          generated_at: string
        }
        Insert: {
          id?: number
          registration_id: number
          file_url: string
          generated_at?: string
        }
        Update: {
          id?: number
          registration_id?: number
          file_url?: string
          generated_at?: string
        }
      }
      content: {
        Row: {
          id: number
          page: string
          section: string
          title: string | null
          content: string | null
          image_url: string | null
          is_active: boolean | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          page: string
          section: string
          title?: string | null
          content?: string | null
          image_url?: string | null
          is_active?: boolean | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          page?: string
          section?: string
          title?: string | null
          content?: string | null
          image_url?: string | null
          is_active?: boolean | null
          created_at?: string
          updated_at?: string
        }
      }
      modules: {
        Row: {
          id: number
          slug: string
          title: string
          description: string | null
          category: string
          fee: number
          team_size_min: number
          team_size_max: number
          image_url: string | null
          is_active: boolean | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          slug: string
          title: string
          description?: string | null
          category: string
          fee?: number
          team_size_min?: number
          team_size_max?: number
          image_url?: string | null
          is_active?: boolean | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          slug?: string
          title?: string
          description?: string | null
          category?: string
          fee?: number
          team_size_min?: number
          team_size_max?: number
          image_url?: string | null
          is_active?: boolean | null
          created_at?: string
          updated_at?: string
        }
      }
      registrations: {
        Row: {
          id: number
          reg_uid: string
          user_id: string
          module_id: number | null
          team_members: Json
          payment_amount: number
          payment_proof_url: string | null
          status: 'pending' | 'approved' | 'rejected'
          rejection_reason: string | null
          certificate_url: string | null
          certificate_generated_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          reg_uid?: string
          user_id: string
          module_id?: number | null
          team_members?: Json
          payment_amount: number
          payment_proof_url?: string | null
          status?: 'pending' | 'approved' | 'rejected'
          rejection_reason?: string | null
          certificate_url?: string | null
          certificate_generated_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          reg_uid?: string
          user_id?: string
          module_id?: number | null
          team_members?: Json
          payment_amount?: number
          payment_proof_url?: string | null
          status?: 'pending' | 'approved' | 'rejected'
          rejection_reason?: string | null
          certificate_url?: string | null
          certificate_generated_at?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      sponsors: {
        Row: {
          id: number
          name: string
          logo_url: string | null
          website_url: string | null
          tier: string
          type: string | null
          is_active: boolean | null
          created_at: string
        }
        Insert: {
          id?: number
          name: string
          logo_url?: string | null
          website_url?: string | null
          tier: string
          type?: string | null
          is_active?: boolean | null
          created_at?: string
        }
        Update: {
          id?: number
          name?: string
          logo_url?: string | null
          website_url?: string | null
          tier?: string
          type?: string | null
          is_active?: boolean | null
          created_at?: string
        }
      }
      teams: {
        Row: {
          id: number
          name: string
          title: string
          category: string
          image_url: string | null
          linkedin_url: string | null
          year: number
          is_active: boolean | null
          created_at: string
        }
        Insert: {
          id?: number
          name: string
          title: string
          category: string
          image_url?: string | null
          linkedin_url?: string | null
          year?: number
          is_active?: boolean | null
          created_at?: string
        }
        Update: {
          id?: number
          name?: string
          title?: string
          category?: string
          image_url?: string | null
          linkedin_url?: string | null
          year?: number
          is_active?: boolean | null
          created_at?: string
        }
      }
      users: {
        Row: {
          id: string
          full_name: string
          email: string
          cnic: string
          phone: string
          roll_no: string | null
          university: string
          role: 'user' | 'admin'
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          full_name: string
          email: string
          cnic: string
          phone: string
          roll_no?: string | null
          university: string
          role?: 'user' | 'admin'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          full_name?: string
          email?: string
          cnic?: string
          phone?: string
          roll_no?: string | null
          university?: string
          role?: 'user' | 'admin'
          created_at?: string
          updated_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      generate_registration_uid: {
        Args: {
          reg_id: number
        }
        Returns: string
      }
    }
    Enums: {
      registration_status: 'pending' | 'approved' | 'rejected'
      user_role: 'user' | 'admin'
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
