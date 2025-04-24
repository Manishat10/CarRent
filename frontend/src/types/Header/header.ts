export interface HeaderProps {
    name: string | null;
    email: string | null;
  }
  
export interface LanguageOption {
    lang_code: string;
    lang_name: string;
  }

export type UserRole = "Visitor" | "Admin" | "Support" | "Client";