import { useState } from "react";
import Input from "../../../common/Input/Input";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";

const PasswordChange = () => {
  interface userPasswordProps {
    currentPassword: string;
    newPassword: string;
  }

  const [userPassword, setUserPassword] = useState<userPasswordProps>({
      currentPassword: "",
      newPassword: "",
  });

  const handleChange = (fieldName: keyof userPasswordProps) => (value: string) => {
      setUserPassword((prev) => ({
          ...prev,
          [fieldName]: value,
      }));
  };

  const [showPassword, setShowPassword] = useState(false);
  const toggleShowPassword = () => setShowPassword((prev) => !prev);

  const [showNewPassword, setShowNewPassword] = useState(false);
  const toggleShowNewPassword = () => setShowNewPassword((prev) => !prev);

  return (
      <>
          <div className="">
              <div className="pb-4 font-medium pt-0 mt-0">Password</div>
              <div className="grid md:grid-cols-2 grid-rows-1 border-1 rounded-md pl-4 pr-4 pt-3 gap-2 pb-2">
                  <div className="grid-1 w-full md:col-span-1 row-span-1">
                      <Input
                          labelText={"Current Password"}
                          onChange={handleChange("currentPassword")}
                          value={userPassword.currentPassword}
                          inputId={"currentPassword"}
                          icon={
                              showPassword ? (
                                  <IoMdEyeOff
                                      onClick={toggleShowPassword}
                                      className="cursor-pointer"
                                  />
                              ) : (
                                  <IoMdEye
                                      onClick={toggleShowPassword}
                                      className="cursor-pointer"
                                  />
                              )
                          }
                      />
                  </div>
                  <div className="grid-2 w-full md:col-span-1 row-span-1">
                      <Input
                          labelText={"New Password"}
                          onChange={handleChange("newPassword")}
                          value={userPassword.newPassword}
                          inputId={"newPassword"}
                          icon={
                              showPassword ? (
                                  <IoMdEyeOff
                                      onClick={toggleShowNewPassword}
                                      className="cursor-pointer"
                                  />
                              ) : (
                                  <IoMdEye
                                      onClick={toggleShowNewPassword}
                                      className="cursor-pointer"
                                  />
                              )
                          }
                      />
                  </div>
              </div>
          </div>
      </>
  );
};
export default PasswordChange;
