export interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmpassword: string;
  role: string | null;
}
export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  registration_date: string;
}
export interface Errors {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmpassword: string;
}