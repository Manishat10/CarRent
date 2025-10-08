import { useEffect, useState } from "react";
import Input from "../../../common/Input/Input";
import { User } from "../../../types/Profile/user";

interface Props {
  user: User;
}

const InfoInput: React.FC<Props> = ({ user }) => {
  interface userInfoProps {
    firstName: string;
    lastName: string;
    phoneNo: string;
  }

  const [userinfo, setUserInfo] = useState<userInfoProps>({
      firstName: "",
      lastName: "",
      phoneNo: "",
  });

  const [errors, setErrors] = useState<userInfoProps>({
      firstName: "",
      lastName: "",
      phoneNo: "",
  });

  useEffect(() => {
      if (user) {
          setUserInfo({
              firstName: user.firstName || "",
              lastName: user.lastName || "",
              phoneNo: user.phone || "",
          });
      }
  },[user]);
  const handleChange = (fieldName: keyof userInfoProps) => (value: string) => {
      setUserInfo((prev) => ({
          ...prev,
          [fieldName]: value,
      }));

      setErrors((prev) => {
          const newErrors = { ...prev };

          if (fieldName === "firstName") {
              if (!value.trim()) {
                  newErrors.firstName = "Name is required";
              } else if (/\s/.test(value)) {
                  newErrors.firstName = "Blank spaces are not allowed";
              } else if (!/^[A-Za-z]+$/.test(value)) {
                  newErrors.firstName = "Only Latin letters are allowed";
              } else {
                  newErrors.firstName = "";
              }
          }

          if (fieldName === "lastName") {
              if (!value.trim()) {
                  newErrors.lastName = "Name is required";
              } else if (/\s/.test(value)) {
                  newErrors.lastName = "Blank spaces are not allowed";
              } else if (!/^[A-Za-z]+$/.test(value)) {
                  newErrors.lastName = "Only Latin letters are allowed";
              } else {
                  newErrors.lastName = "";
              }
          }

          if (fieldName === "phoneNo") {
              if (!value.trim()) {
                  newErrors.phoneNo = "Phone number is required";
              } else if (!/^\d+$/.test(value)) {
                  newErrors.phoneNo = "Only numbers are allowed";
              } else if (value.length < 8) {
                  newErrors.phoneNo = "Phone number must be at least 8 digits";
              } else {
                  newErrors.phoneNo = "";
              }
          }
          return newErrors;
      });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLFormElement>) => {
      if (e.key === "Enter") {
          e.preventDefault();
          const formElements = Array.from(
              e.currentTarget.elements
          ) as HTMLElement[];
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

  return (
      <>
          <div className="pb-4 pt-4 mt:0 font-medium">Personal Info</div>
          <form onKeyDown={handleKeyDown} className="grid md:grid-cols-2 grid-rows-2 border-1 rounded-md pl-4 pr-4 pt-3 gap-2">
              <div className="grid-1 w-full md:col-span-1 row-span-1">
                  <Input
                      type="text"
                      labelText={"Name"}
                      onChange={handleChange("firstName")}
                      value={userinfo.firstName}
                      inputId={"firstName"}
                      errors={errors.firstName}
                  />
              </div>
              <div className="grid-2 w-full md:col-span-1 row-span-1">
                  <Input
                      type="text"
                      labelText={"Surname"}
                      onChange={handleChange("lastName")}
                      value={userinfo.lastName}
                      inputId={"lastName"}
                      errors={errors.lastName}
                  />
              </div>
              <div className="grid-3 w-full md:w-1/2 md:col-span-2 row-span-2">
                  <Input
                      type="text"
                      labelText={"Phone"}
                      onChange={handleChange("phoneNo")}
                      value={userinfo.phoneNo}
                      inputId={"phoneNo"}
                      errors={errors.phoneNo}
                  />
              </div>
          </form>
      </>
  );
};
export default InfoInput;
