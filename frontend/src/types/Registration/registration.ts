export interface FormData {
  name: string;
  surname: string;
  email: string;
  password: string;
  confirmpassword: string;
  Role:string|null;
}
export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  password: string;
  registration_date: string;
}
export interface Errors {
  name: string;
  surname: string;
  email: string;
  password: string;
  confirmpassword: string;
}