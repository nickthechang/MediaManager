export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface AuthResponseDto {
  token: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}

export interface ResetPasswordRequest {
  token: string;
  newPassword: string;
}

export interface UserProfile {
  id: number;
  username: string;
  email: string;
  profileImageUrl: string | null;
  createdAt: string;
}

export interface UserProfileUpdateRequest {
  username: string;
  email: string;
  profileImageUrl: string | null;
}

export interface UserStats {
  totalMedia: number;
  totalWatchEntries: number;
  watchedThisYear: number;
  averageRating: number | null;
}
