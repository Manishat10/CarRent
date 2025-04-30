export const getNavigationPath = (role: string): string => {
    switch (role) {
    case "Admin":
        return "/dasboard";
    case "Support":
        return "/bookings";
    default:
        return "/";
    }
};
