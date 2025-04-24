/* eslint-disable indent */
import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import { MenuItem } from "../../../types/Header/menu";
import { MenuProps } from "../../../types/Header/menu";

const Menu: React.FC<MenuProps> = ({ role_type }) => {
    const location = useLocation();
    let menuItems: MenuItem[] = [];

    switch (role_type) {
        case "Admin":
            menuItems = [{ label: "Dashboard", link: "/" }];
            break;
        case "Support":
            menuItems = [
                { label: "Bookings", link: "/" },
                { label: "Cars", link: "/cars" },
                { label: "Clients", link: "/clients" },
            ];
            break;
        case "Client":
            menuItems = [
                { label: "Home", link: "/" },
                { label: "Cars", link: "/cars" },
                { label: "My Bookings", link: "/mybookings" },
            ];
            break;
        case "Visitor":
        default:
            menuItems = [
                { label: "Home", link: "/" },
                { label: "Cars", link: "/cars" },
            ];
            break;
    }

    return (
        <div className="p-5 menu">
            <ul className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-6 text-sm md:text-base">
                {menuItems.map((item, index) => {
                    const isActive = location.pathname === item.link;
                    return (
                        <li key={index} className="w-full md:w-auto">
                            <NavLink
                                to={item.link}
                                className={`block text-black py-2 md:py-0 md:pb-1 transition-all duration-200 ${isActive
                                    ? "border-b-3 border-red-700 font-medium"
                                    : "hover:border-b-3 hover:border-red-700"
                                    }`}
                            >
                                {item.label}
                            </NavLink>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
};

export default Menu;
