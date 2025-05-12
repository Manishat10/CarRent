// // import { Button } from "../../../components/Button";
// // import AddressInput from "../utils/AddressInfo";
// // import InfoInput from "../utils/InfoInput";
// // import ProfileImageandEmail from "../utils/ProfileImageEmail";
// // import { User } from "../../../types/Profile/user";

// // interface Props {
// //   user: User;
// // }

// // const ProfileInformation: React.FC<Props> = ({ user }) => {
// //   return (
// //     <div className=" overflow-y-scroll no-scrollbar">
// //       <div className="text-3xl font-semibold pb-5">Personal Info</div>
// //       <div>
// //         <ProfileImageandEmail user={user}/>
// //       </div>
// //       <div>
// //         <InfoInput user={user}/>
// //       </div>
// //       <div>
// //         <AddressInput  user={user} />
// //       </div>
// //       <div className="flex justify-end pt-5 pr-2">
// //         <Button variant="primary-s" className="w-1/6 py-2">
// //           Save Changes
// //         </Button>
// //       </div>
// //     </div>
// //   );
// // };
// // export default ProfileInformation;
// import { useEffect, useState } from "react";
// import Input from "../../../common/Input/Input";
// import { User } from "../../../types/Profile/user";
// import profileImg from "../../../assets/user.png";
// import { Button } from "../../../components/Button";
// import axios from "axios";

// interface Props {
//   user: User;
// }

// interface FormDataProps {
//   firstName: string;
//   lastName: string;
//   phone: string;
//   country: string;
//   city: string;
//   postalCode: string;
//   street: string;
//   imageUrl?: string;
// }

// const ProfileInformation: React.FC<Props> = ({ user }) => {
//   const username = localStorage.getItem("userName") || "Unknown User";
//   const email = localStorage.getItem("userEmail") || "Unknown Email";

//   const [imageUrl, setImageUrl] = useState<string>(profileImg);
//   const [formData, setFormData] = useState<FormDataProps>({
//     firstName: "",
//     lastName: "",
//     phone: "",
//     country: "",
//     city: "",
//     postalCode: "",
//     street: "",
//     imageUrl
//   });

//   const [formErrors, setFormErrors] = useState<Partial<FormDataProps>>({});
//   const [visitedFields, setVisitedFields] = useState<Set<string>>(new Set());
//   const [error, setError] = useState<string | null>(null);
//   const [isLoading, setIsLoading] = useState(false); // Add loading state
//   const localImg = localStorage.getItem("imageUrl");
//   useEffect(() => {
//     if (user) {

//       setFormData({
//         firstName: user.firstName || "",
//         lastName: user.lastName || "",
//         phone: user.phone || "",
//         country: user.country || "",
//         city: user.city || "",
//         postalCode: user.postalCode || "",
//         street: user.street || "",
//         imageUrl: user.imageUrl || localImg || profileImg,
//       });
//     }
//   }, [user]);

//  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//   const file = e.target.files?.[0];
//   if (file) {
//     const reader = new FileReader();
//     reader.onloadend = () => {
//       const base64String = reader.result as string;
//       setImageUrl(base64String); // For displaying
//       setFormData((prev) => ({ ...prev, imageUrl: base64String })); // Save to form
//       localStorage.setItem("imageUrl", base64String); // Optional: Save locally
//     };
//     reader.readAsDataURL(file);
//   }
// };



//   const handleInputChange = (field: keyof FormDataProps) => (value: string) => {
//     setFormData((prev) => ({ ...prev, [field]: value }));

//     setFormErrors((prev) => {
//       const errors = { ...prev };
//       if (["firstName", "lastName"].includes(field)) {
//         if (!value.trim()) {
//           errors[field] = "Name is required";
//         } else if (/\s/.test(value)) {
//           errors[field] = "Blank spaces are not allowed";
//         } else if (!/^[A-Za-z]+$/.test(value)) {
//           errors[field] = "Only Latin letters are allowed";
//         } else {
//           delete errors[field];
//         }
//       }

//       if (field === "phone") {
//         if (!value.trim()) {
//           errors.phone = "Phone number is required";
//         } else if (!/^\d+$/.test(value)) {
//           errors.phone = "Only numbers are allowed";
//         } else if (value.length < 8) {
//           errors.phone = "Phone number must be at least 8 digits";
//         } else {
//           delete errors.phone;
//         }
//       }

//       if (["country", "city"].includes(field)) {
//         if (/\s/.test(value)) {
//           errors[field] = "Blank spaces are not allowed";
//         } else {
//           delete errors[field];
//         }
//       }

//       return errors;
//     });
//   };

//   const handleKeyDown = (e: React.KeyboardEvent<HTMLFormElement>) => {
//     if (e.key === "Enter") {
//       e.preventDefault();
//       const formElements = Array.from(
//         e.currentTarget.elements
//       ) as HTMLElement[];
//       const inputs = formElements.filter((el) =>
//         ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName)
//       );
//       const index = inputs.findIndex((el) => el === document.activeElement);
//       if (index !== -1) {
//         const next = inputs[index + 1];
//         if (next && "focus" in next) (next as HTMLElement).focus();
//       }
//     }
//   };

//   const handleFocus = (field: keyof FormDataProps) => () => {
//     setVisitedFields((prev) => new Set(prev).add(field));
//   };
//   const id = localStorage.getItem("userId")
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsLoading(true); // Start loading
//     try {
//       const response = await axios.put(
//         `https://bnrjm4j5x5.execute-api.eu-north-1.amazonaws.com/dev/users/${id}/personal-info`,
//         formData,
//         {
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${localStorage.getItem("token")}`,
//           },
//         }
//       );

//       const data = response.data;
//       if (!data.user) {
//         throw new Error("User data is missing");
//       }

//       // Update formData to reflect response
//       setFormData({
//         firstName: data.user.firstName,
//         lastName: data.user.lastName,
//         phone: data.user.phone,
//         country: data.user.country,
//         city: data.user.city,
//         postalCode: data.user.postalCode,
//         street: data.user.street,
//         imageUrl: data.user.imageUrl || localImg || profileImg,
//       });

//       setError(null);
//     } catch (err) {
//       setError((err as Error).message);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <>
//     <div className="text-3xl font-semibold pb-5">Personal Info</div>
//     <form
//       onKeyDown={handleKeyDown}
//       className="overflow-y-scroll no-scrollbar"
//       onSubmit={handleSubmit}
//     >
//       <div className="relative grid grid-cols-8 border rounded-md p-4 h-[8em] shadow-sm">
//         <div className="col-span-1 flex items-center">
//           <img
//             src={imageUrl}
//             alt="Profile"
//             className="sm:w-22 sm:h-22 rounded-full sm:ronded-full w-16 h-16 object-cover"
//           />
//         </div>
//         <div className="col-span-6 flex flex-col justify-center pl-4">
//           <div className="text-lg font-medium">{username}</div>
//           <div className="text-gray-600 text-sm">{email}</div>
//         </div>
//         <label className="col-span-1 flex items-start justify-end cursor-pointer hover:underline text-sm">
//           <input
//             type="file"
//             accept="image/*"
//             className="hidden"
//             onChange={handleChange}
//           />
//           Change
//         </label>
//       </div>

//       <div className="pb-4 pt-4 font-medium">Personal Info</div>
//       <div className="grid md:grid-cols-2 grid-rows-2 border-1 rounded-md pl-4 pr-4 pt-3 gap-2">
//         <Input
//           type="text"
//           labelText="Name"
//           onChange={handleInputChange("firstName")}
//           value={formData.firstName}
//           inputId="firstName"
//           errors={formErrors.firstName}
//         />
//         <Input
//           type="text"
//           labelText="Surname"
//           onChange={handleInputChange("lastName")}
//           value={formData.lastName}
//           inputId="lastName"
//           errors={formErrors.lastName}
//         />
//         <Input
//           type="text"
//           labelText="Phone"
//           onChange={handleInputChange("phone")}
//           value={formData.phone}
//           inputId="phoneNo"
//           errors={formErrors.phone}
//         />
//       </div>

//       <div className="pb-4 pt-4 font-medium">Address</div>
//       <div className="grid md:grid-cols-2 grid-cols-1 border-1 rounded-md pl-4 pr-4 pt-2 gap-2 pb-1">
//         <Input
//           type="text"
//           name="country"
//           labelText="Country"
//           onChange={handleInputChange("country")}
//           value={formData.country}
//           inputId="country"
//           onFocus={handleFocus("country")}
//           errors={formErrors.country}
//         />
//         <Input
//           type="text"
//           name="city"
//           labelText="City"
//           onChange={handleInputChange("city")}
//           value={formData.city}
//           inputId="city"
//           onFocus={handleFocus("city")}
//           errors={formErrors.city}
//         />
//         <Input
//           type="text"
//           name="postalCode"
//           labelText="Postal Code"
//           onChange={handleInputChange("postalCode")}
//           value={formData.postalCode}
//           inputId="postalCode"
//           onFocus={handleFocus("postalCode")}
//           errors={formErrors.postalCode}
//         />
//         <Input
//           type="text"
//           name="street"
//           labelText="Street"
//           onChange={handleInputChange("street")}
//           value={formData.street}
//           inputId="street"
//           onFocus={handleFocus("street")}
//           errors={formErrors.street}
//         />
//       </div>

//       <div className="flex justify-end pt-5 pr-2">
//         <Button
//           variant="primary-s"
//           className="w-1/6 py-2"
//           type="submit"
//           disabled={isLoading} // Disable button when loading
//         >
//           {isLoading ? (
//             <div className="flex items-center justify-center">
//               {/* Add your spinner here - this can be a CSS spinner or an SVG */}
//               <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                 <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                 <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//               </svg>
//               Saving...
//             </div>
//           ) : (
//             "Save Changes"
//           )}
//         </Button>
//       </div>
//       {error && <p className="text-red-500 pt-2 text-sm">{error}</p>}
//     </form>
//     </>
//   );
// };

// export default ProfileInformation;

import { useEffect, useState } from "react";
import Input from "../../../common/Input/Input";
import { User } from "../../../types/Profile/user";
import profileImg from "../../../assets/user.png";
import { Button } from "../../../components/Button";
import axios from "axios";

interface Props {
    user: User;
}

interface FormDataProps {
    firstName: string;
    lastName: string;
    phone: string;
    country: string;
    city: string;
    postalCode: string;
    street: string;
    userImageUrl?: string;
}

const ProfileInformation: React.FC<Props> = ({ user }) => {
    const username = localStorage.getItem("userName") || "Unknown User";
    const email = localStorage.getItem("userEmail") || "Unknown Email";

    const [imageUrl, setImageUrl] = useState<string>(profileImg);
    const [formData, setFormData] = useState<FormDataProps>({
        firstName: "",
        lastName: "",
        phone: "",
        country: "",
        city: "",
        postalCode: "",
        street: "",
        userImageUrl: profileImg,
    });

    const [formErrors, setFormErrors] = useState<Partial<FormDataProps>>({});
    const [, setVisitedFields] = useState<Set<string>>(new Set());
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const localImg = localStorage.getItem("imageUrl");
        if (user) {
            setImageUrl(localImg || profileImg);
            setFormData({
                firstName: user.firstName || "",
                lastName: user.lastName || "",
                phone: user.phone || "",
                country: user.country || "",
                city: user.city || "",
                postalCode: user.postalCode || "",
                street: user.street || "",
                userImageUrl: user.imageUrl || localImg || profileImg,
            });

        }
    }, [user]);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64String = reader.result as string;
                setImageUrl(base64String);
                setFormData((prev) => ({ ...prev, userImageUrl: base64String }));
                console.log("AFter base64", formData);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleInputChange = (field: keyof FormDataProps) => (value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));

        setFormErrors((prev) => {
            const errors = { ...prev };
            if (["firstName", "lastName"].includes(field)) {
                if (!value.trim()) {
                    errors[field] = "Name is required";
                } else if (/\s/.test(value)) {
                    errors[field] = "Blank spaces are not allowed";
                } else if (!/^[A-Za-z]+$/.test(value)) {
                    errors[field] = "Only Latin letters are allowed";
                } else {
                    delete errors[field];
                }
            }

            if (field === "phone") {
                if (!value.trim()) {
                    errors.phone = "Phone number is required";
                } else if (!/^\d+$/.test(value)) {
                    errors.phone = "Only numbers are allowed";
                } else if (value.length < 8) {
                    errors.phone = "Phone number must be at least 8 digits";
                } else {
                    delete errors.phone;
                }
            }

            if (["country", "city"].includes(field)) {
                if (/\s/.test(value)) {
                    errors[field] = "Blank spaces are not allowed";
                } else {
                    delete errors[field];
                }
            }

            return errors;
        });
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLFormElement>) => {
        if (e.key === "Enter") {
            e.preventDefault();
            const formElements = Array.from(e.currentTarget.elements) as HTMLElement[];
            const inputs = formElements.filter((el) =>
                ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName)
            );
            const index = inputs.findIndex((el) => el === document.activeElement);
            if (index !== -1) {
                const next = inputs[index + 1];
                if (next && "focus" in next) (next as HTMLElement).focus();
            }
        }
    };

    const handleFocus = (field: keyof FormDataProps) => () => {
        setVisitedFields((prev) => new Set(prev).add(field));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        const id = localStorage.getItem("userId");

        try {
            const response = await axios.put(
                `https://bnrjm4j5x5.execute-api.eu-north-1.amazonaws.com/dev/users/${id}/personal-info`,
                formData,
                {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );

            const data = response.data;
            if (!data.user) throw new Error("User data is missing");
            console.log(data.user);
            setFormData({
                firstName: data.user.firstName,
                lastName: data.user.lastName,
                phone: data.user.phone,
                country: data.user.country,
                city: data.user.city,
                postalCode: data.user.postalCode,
                street: data.user.street,
                userImageUrl: data.user.imageUrl || profileImg,
            });

            setImageUrl(data.user.imageUrl || profileImg);
            setError(null);
        } catch (err) {
            setError((err as Error).message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <div className="text-3xl font-semibold pb-5">Personal Info</div>
            <form onKeyDown={handleKeyDown} className="overflow-y-scroll no-scrollbar" onSubmit={handleSubmit}>
                <div className="relative grid grid-cols-8 border rounded-md p-4 h-[8em] shadow-sm">
                    <div className="col-span-1 flex items-center">
                        <img
                            src={imageUrl}
                            alt="Profile"
                            className="sm:w-22 sm:h-22 rounded-full sm:rounded-full w-16 h-16 object-cover"
                        />
                    </div>
                    <div className="col-span-6 flex flex-col justify-center pl-4">
                        <div className="text-lg font-medium">{username}</div>
                        <div className="text-gray-600 text-sm">{email}</div>
                    </div>
                    <label className="col-span-1 flex items-start justify-end cursor-pointer hover:underline text-sm">
                        <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handleImageChange}
                        />
                        Change
                    </label>
                </div>

                <div className="pb-4 pt-4 font-medium">Personal Info</div>
                <div className="grid md:grid-cols-2 grid-rows-2 border-1 rounded-md pl-4 pr-4 pt-3 gap-2">
                    <Input type="text" labelText="Name" onChange={handleInputChange("firstName")} value={formData.firstName} inputId="firstName" errors={formErrors.firstName} />
                    <Input type="text" labelText="Surname" onChange={handleInputChange("lastName")} value={formData.lastName} inputId="lastName" errors={formErrors.lastName} />
                    <Input type="text" labelText="Phone" onChange={handleInputChange("phone")} value={formData.phone} inputId="phoneNo" errors={formErrors.phone} />
                </div>

                <div className="pb-4 pt-4 font-medium">Address</div>
                <div className="grid md:grid-cols-2 grid-cols-1 border-1 rounded-md pl-4 pr-4 pt-2 gap-2 pb-1">
                    <Input type="text" name="country" labelText="Country" onChange={handleInputChange("country")} value={formData.country} inputId="country" onFocus={handleFocus("country")} errors={formErrors.country} />
                    <Input type="text" name="city" labelText="City" onChange={handleInputChange("city")} value={formData.city} inputId="city" onFocus={handleFocus("city")} errors={formErrors.city} />
                    <Input type="text" name="postalCode" labelText="Postal Code" onChange={handleInputChange("postalCode")} value={formData.postalCode} inputId="postalCode" onFocus={handleFocus("postalCode")} errors={formErrors.postalCode} />
                    <Input type="text" name="street" labelText="Street" onChange={handleInputChange("street")} value={formData.street} inputId="street" onFocus={handleFocus("street")} errors={formErrors.street} />
                </div>

                <div className="flex justify-end pt-5 pr-2">
                    <Button variant="primary-s" className="w-1/6 py-2" type="submit" disabled={isLoading}>
                        {isLoading ? (
                            <div className="flex items-center justify-center">
                                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Saving...
                            </div>
                        ) : (
                            "Save Changes"
                        )}
                    </Button>
                </div>

                {error && <p className="text-red-500 pt-2 text-sm">{error}</p>}
            </form>
        </>
    );
};

export default ProfileInformation;
