// // import React, { useState } from "react";
// // import { useAppSelector } from "../../store/hooks"; // Assuming this is where your Redux hooks are defined
// // import Menu from "./utils/Menu";
// // import img from "../../assets/Logo.png";
// // import profileimg from "../../assets/photo.png";
// // import { Link } from "react-router-dom";
// // import { VscBell, VscThreeBars, VscClose } from "react-icons/vsc";
// // import { LanguageOption, UserRole } from "../../types/Header/header";

// const Header: React.FC = () => {
//   const [selectLanguage, setSelectLanguage] = useState<string>("EN");
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   // Get user data from Redux store
//   const user = useAppSelector((state) => state.user.user); // Assuming `user` data includes name, email, and role

//   // Default to empty strings if user is not available
//   const name = user?.name || "";
//   const email = user?.email || "";
//   const role = user?.role || "Visitor";  // Default to "Visitor" if no role is found

//   const languages: LanguageOption[] = [
//     { lang_code: "En", lang_name: "English" },
//     { lang_code: "Es", lang_name: "Spanish" },
//     { lang_code: "Fr", lang_name: "French" },
//     { lang_code: "De", lang_name: "German" },
//     { lang_code: "Zf", lang_name: "Chinese" },
//   ];

// // const Header: React.FC = () => {
// //     const [selectLanguage, setSelectLanguage] = useState<string>("EN");
// //     const [isMenuOpen, setIsMenuOpen] = useState(false);

// //     // Get user data from Redux store
// //     const user = useAppSelector((state) => state.user.user); // Assuming `user` data includes name, email, and role

// //     // Default to empty strings if user is not available
// //     const name = user?.name || "";
// //     const email = user?.email || "";
// //     const role = user?.role || "Visitor";  // Default to "Visitor" if no role is found

// //     const languages: LanguageOption[] = [
// //         { lang_code: "En", lang_name: "English" },
// //         { lang_code: "Es", lang_name: "Spanish" },
// //         { lang_code: "Fr", lang_name: "French" },
// //         { lang_code: "De", lang_name: "German" },
// //         { lang_code: "Zf", lang_name: "Chinese" },
// //     ];

//   // Get Role Type from user data (using Redux store)
//   const currentRole: UserRole = role as UserRole;
// //     // Get Role Type from user data (using Redux store)
// //     const currentRole: UserRole = role as UserRole;

//   const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
//   const closeMenu = () => setIsMenuOpen(false);

//   return (
//     <div className="relative">
//       <nav className="flex justify-between bg-[#fef5e3]">
//         <div className="flex items-center p-3">
//           <button onClick={toggleMenu} className="md:hidden mr-2 text-2xl" aria-label="Toggle menu">
//             {isMenuOpen ? <VscClose /> : <VscThreeBars />}
//           </button>
//           <img src={img} alt="Logo" className="w-32 sm:w-28 xs:w-24 p-2" />
//         </div>
// //     const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
// //     const closeMenu = () => setIsMenuOpen(false);

// //     return (
// //         <div className="relative">
// //             <nav className="flex justify-between bg-[#fef5e3]">
// //                 <div className="flex items-center p-3">
// //                     <button onClick={toggleMenu} className="md:hidden mr-2 text-2xl" aria-label="Toggle menu">
// //                         {isMenuOpen ? <VscClose /> : <VscThreeBars />}
// //                     </button>
// //                     <img src={img} alt="Logo" className="w-32 sm:w-28 xs:w-24 p-2" />
// //                 </div>

//         <div className="hidden md:flex justify-center">
//           <Menu role_type={currentRole} />
//         </div>
// //                 <div className="hidden md:flex justify-center">
// //                     <Menu role_type={currentRole} />
// //                 </div>

//         <div className="hidden md:flex items-center text-sm md:text-base gap-2 p-2">
//           {currentRole !== "Visitor" && (
//             <img src={profileimg} alt="Profile" className="w-10 h-10 rounded-full bg-gray-100" />
//           )}
//           <div>
//             {currentRole === "Visitor" ? (
//               <Link to="/login">Login</Link>
//             ) : (
//               <p>Hello, {name} ({currentRole})</p>
//             )}
//           </div>
//           {currentRole !== "Visitor" && <VscBell className="text-xl pl-2" />}
//           <div className="pl-1 pr-2">
//             <select
//               className="text-md px-2 py-1 focus:outline-none"
//               value={selectLanguage}
//               onChange={(e) => setSelectLanguage(e.target.value)}
//             >
//               {languages.map((lang) => (
//                 <option key={lang.lang_code} value={lang.lang_code}>
//                   {lang.lang_code}
//                 </option>
//               ))}
//             </select>
//           </div>
//         </div>
//       </nav>
// //                 <div className="hidden md:flex items-center text-sm md:text-base gap-2 p-2">
// //                     {currentRole !== "Visitor" && (
// //                         <img src={profileimg} alt="Profile" className="w-10 h-10 rounded-full bg-gray-100" />
// //                     )}
// //                     <div>
// //                         {currentRole === "Visitor" ? (
// //                             <Link to="/login">Login</Link>
// //                         ) : (
// //                             <p>Hello, {name} ({currentRole})</p>
// //                         )}
// //                     </div>
// //                     {currentRole !== "Visitor" && <VscBell className="text-xl pl-2" />}
// //                     <div className="pl-1 pr-2">
// //                         <select
// //                             className="text-md px-2 py-1 focus:outline-none"
// //                             value={selectLanguage}
// //                             onChange={(e) => setSelectLanguage(e.target.value)}
// //                         >
// //                             {languages.map((lang) => (
// //                                 <option key={lang.lang_code} value={lang.lang_code}>
// //                                     {lang.lang_code}
// //                                 </option>
// //                             ))}
// //                         </select>
// //                     </div>
// //                 </div>
// //             </nav>

//       <div className={`fixed inset-y-0 left-0 transform ${isMenuOpen ? "translate-x-0" : "-translate-x-full"} 
//         md:hidden transition-transform duration-300 ease-in-out z-50 w-64 bg-[#fef5e3] shadow-lg overflow-y-auto`}>
//         <div className="p-4">
//           <div className="flex flex-col items-center mb-6 border-b pb-4">
//             <div className="pl-50">
//               <button onClick={closeMenu} className="text-xl p-1" aria-label="Close menu">
//                 <VscClose />
//               </button>
//             </div>
//             {currentRole !== "Visitor" && (
//               <img src={profileimg} alt="Profile" className="w-16 h-16 bg-gray-100 rounded-full my-2" />
//             )}
//             <div className="text-center mb-2">
//               {currentRole === "Visitor" ? (
//                 <Link to="/login" className="hover:underline" onClick={closeMenu}>Login</Link>
//               ) : (
//                 <>
//                   <p className="font-medium">Hello, {name}</p>
//                   <p className="text-sm text-gray-600">({currentRole})</p>
//                 </>
//               )}
//             </div>
//             {currentRole !== "Visitor" && (
//               <div className="flex justify-center space-x-4">
//                 <button className="p-2 rounded-full hover:bg-gray-200">
//                   <VscBell className="text-xl" />
//                 </button>
//                 <select
//                   className="text-md px-2 py-1 bg-transparent"
//                   value={selectLanguage}
//                   onChange={(e) => {
//                     setSelectLanguage(e.target.value);
//                     closeMenu();
//                   }}
//                 >
//                   {languages.map((lang) => (
//                     <option key={lang.lang_code} value={lang.lang_code}>
//                       {lang.lang_code}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             )}
//           </div>
// //             <div className={`fixed inset-y-0 left-0 transform ${isMenuOpen ? "translate-x-0" : "-translate-x-full"} 
// //         md:hidden transition-transform duration-300 ease-in-out z-50 w-64 bg-[#fef5e3] shadow-lg overflow-y-auto`}>
// //                 <div className="p-4">
// //                     <div className="flex flex-col items-center mb-6 border-b pb-4">
// //                         <div className="pl-50">
// //                             <button onClick={closeMenu} className="text-xl p-1" aria-label="Close menu">
// //                                 <VscClose />
// //                             </button>
// //                         </div>
// //                         {currentRole !== "Visitor" && (
// //                             <img src={profileimg} alt="Profile" className="w-16 h-16 bg-gray-100 rounded-full my-2" />
// //                         )}
// //                         <div className="text-center mb-2">
// //                             {currentRole === "Visitor" ? (
// //                                 <Link to="/login" className="hover:underline" onClick={closeMenu}>Login</Link>
// //                             ) : (
// //                                 <>
// //                                     <p className="font-medium">Hello, {name}</p>
// //                                     <p className="text-sm text-gray-600">({currentRole})</p>
// //                                 </>
// //                             )}
// //                         </div>
// //                         {currentRole !== "Visitor" && (
// //                             <div className="flex justify-center space-x-4">
// //                                 <button className="p-2 rounded-full hover:bg-gray-200">
// //                                     <VscBell className="text-xl" />
// //                                 </button>
// //                                 <select
// //                                     className="text-md px-2 py-1 bg-transparent"
// //                                     value={selectLanguage}
// //                                     onChange={(e) => {
// //                                         setSelectLanguage(e.target.value);
// //                                         closeMenu();
// //                                     }}
// //                                 >
// //                                     {languages.map((lang) => (
// //                                         <option key={lang.lang_code} value={lang.lang_code}>
// //                                             {lang.lang_code}
// //                                         </option>
// //                                     ))}
// //                                 </select>
// //                             </div>
// //                         )}
// //                     </div>

//           <div onClick={closeMenu}>
//             <Menu role_type={currentRole} />
//           </div>
//         </div>
//       </div>
// //                     <div onClick={closeMenu}>
// //                         <Menu role_type={currentRole} />
// //                     </div>
// //                 </div>
// //             </div>

//       {isMenuOpen && (
//         <div className="fixed inset-0 bg-black bg-opacity-10 z-40 md:hidden" onClick={closeMenu}></div>
//       )}
//     </div>
//   );
// };
// //             {isMenuOpen && (
// //                 <div className="fixed inset-0 bg-black bg-opacity-10 z-40 md:hidden" onClick={closeMenu}></div>
// //             )}
// //         </div>
// //     );
// // };

// // export default Header;