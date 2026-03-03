from supabase import create_client, Client
from app.config import get_settings

def get_supabase_client() -> Client:
    """
    Creates and returns a Supabase client configured with the Anon Key.
    Used for general operations where RLS applies based on the current user.
    """
    settings = get_settings()
    return create_client(settings.supabase_url, settings.supabase_anon_key)

def get_supabase_admin() -> Client:
    """
    Creates and returns a Supabase client configured with the Service Role Key.
    WARNING: Bypasses Row Level Security (RLS). Use only for admin operations.
    """
    settings = get_settings()
    return create_client(settings.supabase_url, settings.supabase_service_role_key)
