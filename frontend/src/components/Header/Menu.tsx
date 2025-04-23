import React from "react";

interface MenuItem {
  label: string;
  link: string;
}

interface MenuProps {
  role_type: string;
}

const Menu: React.FC<MenuProps> = ({ role_type }) => {
  let menuItems: MenuItem[] = [];

  switch (role_type) {
    case "Admin":
      menuItems = [{ label: "Dashboard", link: "/dashboard" }];
      break;

    case "Support Agent":
      menuItems = [
        { label: "Cars", link: "/cars" },
        { label: "Clients", link: "/clients" },
        { label: "Bookings", link: "/bookings" },
      ];
      break;

    case "Client":
      menuItems = [
        { label: "Home", link: "/" },
        { label: "Cars", link: "/cars" },
        { label: "My Bookings", link: "/mybookings" },
      ];
      break;

    case "Guest":
    default:
      menuItems = [
        { label: "Home", link: "/" },
        { label: "Cars", link: "/cars" },
      ];
      break;
  }

  return (
    <div className="p-5 menu">
      <ul className="flex justify-center items-center gap-6 text-sm md:text-base text-center">
        {menuItems.map((item, index) => (
          <li key={index}>
            <a href={item.link} className="text-black  hover:border-b-3 hover:border-red-700 hover:pb-1">
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Menu;
