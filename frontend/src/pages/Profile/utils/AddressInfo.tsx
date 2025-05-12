import { useEffect, useState } from "react";
import Input from "../../../common/Input/Input";
import { User } from "../../../types/Profile/user";


interface Props {
  user: User;
}

const AddressInput: React.FC<Props> = ({ user })=> {
  interface userAddressProps {
    country: string;
    city: string;
    postalCode: string;
    street: string;
  }

  const [address, setAddress] = useState<userAddressProps>({
      country: "",
      city: "",
      postalCode: "",
      street: "",
  });

  const [errors, setErrors] = useState<userAddressProps>({
      country: "",
      city: "",
      postalCode: "",
      street: "",
  });

  useEffect(() => {
      if (user){
          setAddress({
              country: user.country || "",
              city: user.city || "",
              postalCode: user.postalCode || "",
              street: user.street || "",
          });
      }
  }, [user]);

  const handleChange = (fieldName: keyof userAddressProps) => (value: string) => {
      setAddress((prev) => ({
          ...prev,
          [fieldName]: value,
      }));

      setErrors((prev) => {
          const newErrors = { ...prev };

          if (fieldName === "country") {
              if (/\s/.test(value)) {
                  newErrors.country = "Blank spaces are not allowed";
              }else {
                  newErrors.country = "";
              }
          }

          if (fieldName === "city") {
              if (/\s/.test(value)) {
                  newErrors.city = "Blank spaces are not allowed";
              } else {
                  newErrors.city = "";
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

  const [visitedFields, setVisitedFields] = useState<Set<string>>(new Set());
  const handleFocus = (fieldName: keyof userAddressProps) => () => {
      setVisitedFields((prev) => new Set(prev).add(fieldName));
  };

  return (
      <>
          <div className="">
              <div className="pb-4 pt-2 font-medium">Address</div>
              <form
                  className="grid md:grid-cols-2 grid-cols-1 border-1 rounded-md pl-4 pr-4 pt-2 gap-2 pb-1"
                  onSubmit={() => {}}
                  onKeyDown={handleKeyDown}
              >
                  <div className="grid-1 w-full md:col-span-1 row-span-1">
                      <Input
                          type="text"
                          name="country"
                          labelText="Country"
                          onChange={handleChange("country")}
                          value={address.country}
                          inputId={"country"}
                          onFocus={handleFocus("country")}
                      />
                  </div>
                  <div className="grid-2 w-full md:col-span-1 row-span-1">
                      <Input
                          type="text"
                          name="city"
                          labelText={"City"}
                          onChange={handleChange("city")}
                          value={address.city}
                          inputId={"city"}
                          onFocus={handleFocus("city")}
                      />
                  </div>
                  <div className="grid-3 w-full md:col-span-1 row-span-1">
                      <Input
                          type="text"
                          name="postalCode"
                          labelText={"Postal Code"}
                          onChange={handleChange("postalCode")}
                          value={address.postalCode}
                          inputId={"postalCode"}
                          onFocus={handleFocus("postalCode")}
                      />
                  </div>
                  <div className="grid-4 w-full md:col-span-1 row-span-1">
                      <Input
                          type="text"
                          name="street"
                          labelText={"Street"}
                          onChange={handleChange("street")}
                          value={address.street}
                          inputId={"street"}
                          onBlur={handleFocus("street")}
                      />
                  </div>
              </form>
          </div>
      </>
  );
};
export default AddressInput;
