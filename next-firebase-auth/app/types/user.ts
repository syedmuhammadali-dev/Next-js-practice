export interface User {
  uid: string;
  email: string;
  name?: string;
  docId?: string;
}

export interface UserData {
  name?: string;
  email: string;
  password: string;
}
