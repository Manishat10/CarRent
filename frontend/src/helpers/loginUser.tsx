// utils/userRoles.ts
import userData from "../assets/JSON/db.json";

// const supportAgents = supportAgentsData.supportAgent || [];
const users = userData.registrations || [];

export const loginUser = (email: string | null): string | undefined => {

    const user = users.find((user) => user.email === email);
    if (user) {
        return user.name;
    }

};