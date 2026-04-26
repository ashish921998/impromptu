/**
 * Supabase database types for Impromptu.
 * Mirrors the Postgres schema. Regenerate with `supabase gen types typescript` once the DB is live.
 */

export type MeetupMembershipStatus = 'pending' | 'approved' | 'declined';
export type NotificationType = 'approved' | 'new_meetup' | 'note' | 'you_approved' | 'rsvp';

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          display_name: string;
          avatar_uri: string | null;
          location: string | null;
          age: number | null;
          neighborhood: string | null;
          role: string | null;
          is_admin: boolean;
          rating: number | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          display_name: string;
          avatar_uri?: string | null;
          location?: string | null;
          age?: number | null;
          neighborhood?: string | null;
          role?: string | null;
          is_admin?: boolean;
          rating?: number | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          display_name?: string;
          avatar_uri?: string | null;
          location?: string | null;
          age?: number | null;
          neighborhood?: string | null;
          role?: string | null;
          is_admin?: boolean;
          rating?: number | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      meetups: {
        Row: {
          id: string;
          host_id: string;
          title: string;
          description: string;
          location_text: string;
          starts_at: string;
          hero_uri: string | null;
          requires_approval: boolean;
          max_guests: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          host_id: string;
          title: string;
          description: string;
          location_text: string;
          starts_at: string;
          hero_uri?: string | null;
          requires_approval?: boolean;
          max_guests?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          host_id?: string;
          title?: string;
          description?: string;
          location_text?: string;
          starts_at?: string;
          hero_uri?: string | null;
          requires_approval?: boolean;
          max_guests?: number;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'meetups_host_id_fkey';
            columns: ['host_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      meetup_memberships: {
        Row: {
          id: string;
          meetup_id: string;
          user_id: string;
          status: MeetupMembershipStatus;
          message: string | null;
          bringing_guest: boolean;
          created_at: string;
          responded_at: string | null;
          responded_by: string | null;
        };
        Insert: {
          id?: string;
          meetup_id: string;
          user_id: string;
          status?: MeetupMembershipStatus;
          message?: string | null;
          bringing_guest?: boolean;
          created_at?: string;
          responded_at?: string | null;
          responded_by?: string | null;
        };
        Update: {
          status?: MeetupMembershipStatus;
          message?: string | null;
          bringing_guest?: boolean;
          responded_at?: string | null;
          responded_by?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'meetup_memberships_meetup_id_fkey';
            columns: ['meetup_id'];
            isOneToOne: false;
            referencedRelation: 'meetups';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'meetup_memberships_user_id_fkey';
            columns: ['user_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'meetup_memberships_responded_by_fkey';
            columns: ['responded_by'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
        ];
      };
      notifications: {
        Row: {
          id: string;
          recipient_user_id: string;
          actor_user_id: string | null;
          meetup_id: string | null;
          type: NotificationType;
          message: string;
          unread: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          recipient_user_id: string;
          actor_user_id?: string | null;
          meetup_id?: string | null;
          type: NotificationType;
          message: string;
          unread?: boolean;
          created_at?: string;
        };
        Update: {
          unread?: boolean;
        };
        Relationships: [
          {
            foreignKeyName: 'notifications_recipient_user_id_fkey';
            columns: ['recipient_user_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'notifications_actor_user_id_fkey';
            columns: ['actor_user_id'];
            isOneToOne: false;
            referencedRelation: 'profiles';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'notifications_meetup_id_fkey';
            columns: ['meetup_id'];
            isOneToOne: false;
            referencedRelation: 'meetups';
            referencedColumns: ['id'];
          },
        ];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      meetup_membership_status: MeetupMembershipStatus;
      notification_type: NotificationType;
    };
  };
};
