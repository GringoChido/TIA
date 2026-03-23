export type UserMode = 'visitor' | 'local';
export type Language = 'en' | 'es' | 'ja';

export type UserPreferences = {
  id: string;
  userId: string;
  language: Language;
  mode: UserMode;
  createdAt: string;
};
