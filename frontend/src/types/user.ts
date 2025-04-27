export interface User {
    id: string;
    name: string;
    email: string;
    Role: string;
    password: string;
}

export interface ILoggedUser {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: string;
}