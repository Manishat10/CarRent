import { useState } from 'react'
// import image from '../../assets/side-picture.png'
import Input from '../../components/Input'
import { Button } from '../../components/Button'
import Alert from '../../hooks/Alertfile'
import data from '../../assets/JSON/db.json'
import { IoMdEye } from 'react-icons/io'
import { IoMdEyeOff } from 'react-icons/io'
import { Link, useNavigate } from 'react-router-dom'

import { useAppDispatch } from '../../store/hooks';
import { loginSuccess } from '../../store/User/userSlice';




interface User {

    id: string;
    name: string;
    email: string;
    Role: string;
    password: string;

}

function Login() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, seterror] = useState<validationError>({});
    const [vaild, setvalid] = useState(false)
    const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string; sub?: string } | null>(null);
    const [showPassword, setShowPassword] = useState(false);

    const toggleShowPassword = () => setShowPassword((prev) => !prev);
    const navigate = useNavigate();

    interface validationError {
        email?: string;
        password?: string
    }

    //added get user type->by feature/EPMEDAI-16580


    //

    const dispatch = useAppDispatch();
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        let isvalid = true;
        let validationError: validationError = {}
        let errorMessages: string[] = [];
        if (email === "" || email === null) {
            isvalid = false
            validationError.email = "Email requireds"
            errorMessages.push(validationError.email);
        }
        else if (!/\S+@\S+\.\S+/.test(email)) {
            isvalid = false;
            validationError.email = "Email is not valid"
            errorMessages.push(validationError.email);
        }

        if (password === "" || password === null) {
            isvalid = false
            validationError.password = "Please enter your details"
            errorMessages.push(validationError.password);
        }
        else if (password.length < 8) {
            isvalid = false
            validationError.password = "password lengthis less than requied"
            errorMessages.push(validationError.password);
        }
        else if (!/\d/.test(password)) {
            isvalid = false
            validationError.password = "Password requied altest one number "
            errorMessages.push(validationError.password);
        }
        else if ((!/[A-Z]/.test(password))) {
            isvalid = false
            validationError.password = "Password requied altest one capital letter "
            errorMessages.push(validationError.password);
        }
        seterror(validationError)
        setvalid(isvalid)



        if (isvalid) {
            const unserfound = (data.registrations as User[]).find(
                (user) => user.email === email && user.password === password

            );

            if (unserfound) {
                dispatch(loginSuccess({
                    name: unserfound.name,
                    email: unserfound.email,
                    role: unserfound.Role,
                }));
                localStorage.setItem('email',unserfound.email);
                localStorage.setItem('name',unserfound.name);
                localStorage.setItem('role',unserfound.Role);

                console.log(unserfound.Role)
                switch (unserfound.Role) {
                    case "Visitor":
                        navigate("/");
                        break;
                    case "Admin":
                        navigate("/admin");
                        break;
                    case "Support":
                        navigate("/support");
                        break;
                    default:
                        navigate("/");
                        break;
                }
            }

        }



        else {
            console.log("user does not exist")
            setAlert({
                message: 'Failed',
                sub: 'User not found  ',
                type: 'error'
            })
        }
    }




    return (
        <div className=''>
            {/* <div className="side-picture    md:w-1/2 ">
                <img src={image} alt="" className='md:block  object-cover hidden h-screen w-full' />

            </div> */}
            <div className=" w-full md:w-1/2  fixed items-center justify-center">

                <div className=" sm:p-4 md:w-2/3 pl-6 ">
                    <div className="   z-30">
                        {alert && (
                            <Alert
                                type={alert.type}
                                message={alert.message}
                                subMessage={alert.sub}
                                onClose={() => setAlert(null)}
                            />
                        )}
                    </div>
                </div>

                <div className=" h-screen flex flex-col   items-center justify-center ">

                    <h1 className='text-6xl font-bold '>Log in </h1>
                    <span className='text-gray-400 text-xl pt-2'>Glad to see you again</span>


                    <form onSubmit={handleSubmit} className='flex  md:p-9  lg:pl-38 lg:pr-30  md:w-full flex-col pb-5'>

                        <Input
                            inputId="email"
                            labelText="Email"
                            type=""
                            value={email}
                            onChange={(value: string) => setEmail(value)}
                            placeholderText=" Write your email"

                            errors={error.email} // Pass email error
                            supportiveText={
                                error.email
                                    ? undefined
                                    : "          "
                            }
                        />
                        {/* {error.email && (
                            <span className="error text-xs" style={{ color: "red" }}>{error.email}</span>
                        )} */}
                        {/* <input type="Email" value={email} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setemail(e.target.value)} placeholder=" Write your email" className='p-2  text-gray-400 bg-white  rounded-xl  border-2 border-gray-300' /> */}

                        <Input
                            inputId="password"
                            labelText="Password"
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(value: string) => setPassword(value)}
                            placeholderText=" Write your password"
                            min={8}
                            errors={error.password}
                            icon={
                                showPassword ? (
                                    <IoMdEyeOff onClick={toggleShowPassword} className="cursor-pointer" />
                                ) : (
                                    <IoMdEye onClick={toggleShowPassword} className="cursor-pointer" />
                                )
                            }
                            supportiveText={
                                error.password
                                    ? undefined
                                    : "Minimum 8 characters with at least one capital letter and one digit"
                            }
                        />
                        {/* {error.password && (
                            <span className="error text-xs" style={{ color: "red" }}>{error.password}</span>
                        )} */}


                        {/* <input type="password" value={password} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)} placeholder="Write your password" name="" id="password" className='p-2 text-gray-400  bg-white  rounded-xl  border-2 border-gray-300' /> */}

                        <Button variant='primary-m' className='p-4 mt-6' >
                            Login
                        </Button>
                    </form>
                    <span className='flex '><h2 className='text-gray-400'>New here? </h2>
                        <Link to="/registration" className='text-black-600 ml-2'>
                            <strong> Create an account</strong>
                        </Link>

                    </span>


                </div>
            </div>
        </div >
    )
}

export default Login