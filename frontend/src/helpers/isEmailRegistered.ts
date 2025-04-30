import { readFileSync } from "fs";
import path from "path";
import { User } from "../types/user";

const DB_PATH = path.join(__dirname, "../../db.json");

export const isEmailRegistered = (email: string): boolean => {
    try {
        const rawData = readFileSync(DB_PATH, "utf-8");
        const db = JSON.parse(rawData);
        return db.users.some((user: User) =>
            user.email.toLowerCase() === email.toLowerCase()
        );
    } catch (error) {
        console.error("Error reading db.json:", error);
        return false;
    }
};