// utils/userRoles.ts
import adminData from "../assets/JSON/admin.json";
import supportAgentsData from "../assets/JSON/supportAgent.json";

type UserRole = "Visitor" | "Admin" | "Support" | "Client";

const admins = adminData.admin || [];
const supportAgents = supportAgentsData.supportAgent || [];

export const getUserRole = (email: string | null): UserRole => {
  if (!email) {
    return "Visitor";
  }

  const lowerEmail = email.toLowerCase();

  if (admins.some((admin) => admin.email.toLowerCase() === lowerEmail)) {
    return "Admin";
  }
  if (supportAgents.some((agent) => agent.email.toLowerCase() === lowerEmail)) {
    return "Support";
  }
  return "Client";
};