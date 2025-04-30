// utils/userRoles.ts

import userData from "../assets/JSON/db.json";

type UserRole = "Visitor" | "Admin" | "Support" | "Client";

const users = userData.registrations || [];

export const roleType = (email: string | null): UserRole => {
    if (!email) {
        return "Visitor";
    }

    const user = users.find((user) => user.email === email);
    if (user) {
        console.log(user.Role);
        return user.Role as UserRole;
        // Assuming UserRole type includes "Admin", "Support", "Client"
    }

    return "Visitor"; // Default role if email not found
};
