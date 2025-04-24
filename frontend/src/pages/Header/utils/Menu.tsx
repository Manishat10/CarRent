// import React from "react";
// import { Link, NavLink } from "react-router";


// interface MenuItem {
//   label: string;
//   link: string;
// }


// interface MenuProps {
//   role_type: string;
// }


// const Menu: React.FC<MenuProps> = ({ role_type }) => {
//   let menuItems: MenuItem[] = [];


//   switch (role_type) {
//     case "Admin":
//       menuItems = [{ label: "Dashboard", link: "/dashboard" }];
//       break;


//     case "Support Agent":
//       menuItems = [
//         { label: "Bookings", link: "/bookings" },
//         { label: "Cars", link: "/cars" },
//         { label: "Clients", link: "/clients" },
//       ];
//       break;


//     case "Client":
//       menuItems = [
//         { label: "Home", link: "/"},
//         { label: "Cars", link: "/cars" },
//         { label: "My Bookings", link: "/mybookings" },
//       ];
//       break;


//     case "Visitor":
//     default:
//       menuItems = [
//         { label: "Home", link: "/" },
//         { label: "Cars", link: "/cars" },
//       ];
//       break;
//   }


//   return (
//     <div className="p-5 menu">
//       <ul className="flex justify-center items-center gap-15 text-sm md:text-base text-center">
//         {menuItems.map((item, index) => (
//           <li key={index}>
//             {/* <Link to={item.link}
//              className="text-black  focus:border-b-3 focus:border-red-700 focus:pb-1">
//               {item.label}
//             </Link> */}
//             <NavLink 
//               to={item.link} 
//               className={({ isActive }) => 
//                 isActive 
//                   ? "text-black border-b-2 border-red-700 pb-1" 
//                   : "text-black focus:border-b-2 focus:border-red-700 focus:pb-1"
//               }
//             >
//               {item.label}
//             </NavLink>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };


// export default Menu;



import React from "react";
import { NavLink, useLocation } from "react-router-dom";

interface MenuItem {
  label: string;
  link: string;
}

interface MenuProps {
  role_type: string;
}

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
        { label: "Home", link: "/"},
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
    // <div className="p-5 menu">
    //   <ul className="flex justify-center items-center gap-6 text-sm md:text-base text-center">
    //     {menuItems.map((item, index) => {
    //       const isActive = location.pathname === item.link;
    //       return (
    //         <li key={index}>
    //           <NavLink
    //             to={item.link}
    //             className={`text-black pb-1 transition-all duration-200 ${
    //               isActive 
    //                 ? "border-b-3 border-red-700 font-medium" 
    //                 : "hover:border-b-3 hover:border-red-700"
    //             }`}
    //           >
    //             {item.label}
    //           </NavLink>
    //         </li>
    //       );
    //     })}
    //   </ul>
    // </div>
    <div className="p-5 menu">
  <ul className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-6 text-sm md:text-base">
    {menuItems.map((item, index) => {
      const isActive = location.pathname === item.link;
      return (
        <li key={index} className="w-full md:w-auto">
          <NavLink
            to={item.link}
            className={`block text-black py-2 md:py-0 md:pb-1 transition-all duration-200 ${
              isActive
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