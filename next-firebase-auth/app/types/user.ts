export interface User {
  uid: string;
  email: string;
  name?: string;
  docId?: string;
}

export interface UserFormData {
  name?: string;
  email: string;
  password: string;
}

export interface UserState {
  usersList: User[];
}

export interface AuthState {
  isAuthenticated: User | null;
}
