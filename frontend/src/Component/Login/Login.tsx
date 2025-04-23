import { useState } from 'react'
import image from '../../assets/side-picture.png'
import Input from '../input/Input'
import { Button } from '../Button'
import Alert from '../../hooks/Alertfile'
import data from './user.json'

// const data = require('./user.json')
interface User {
    id: number;
    name: string;
    email: string;
    phone: string;
    password: string;
    registration_date: string;
}

function Login() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, seterror] = useState<validstionError>({});
    const [vaild, setvalid] = useState(false)
    const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string; sub?: string } | null>(null);



    interface validstionError {
        email?: string;
        password?: string
    }
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        let isvalid = true;
        let validstionError: validstionError = {}
        let errorMessages: string[] = [];
        if (email === "" || email === null) {
            isvalid = false
            validstionError.email = "Email required;"
            errorMessages.push(validstionError.email);
        }
        else if (!/\S+@\S+\.\S+/.test(email)) {
            isvalid = false;
            validstionError.email = "Email is not valid;"
            errorMessages.push(validstionError.email);
        }

        if (password === "" || password === null) {
            isvalid = false
            validstionError.password = "Email is not correct;"
            errorMessages.push(validstionError.password);
        }
        else if (password.length < 8) {
            isvalid = false
            validstionError.password = "password lengthis less than requied"
            errorMessages.push(validstionError.password);
        }
        else if (!/\d/.test(password)) {
            isvalid = false
            validstionError.password = "password requied altest one number "
            errorMessages.push(validstionError.password);
        }
        else if ((!/[A-Z]/.test(password))) {
            isvalid = false
            validstionError.password = "password requied altest one capital letter "
            errorMessages.push(validstionError.password);
        }
        seterror(validstionError)
        setvalid(isvalid)
        // if (!isvalid) {
        //     setAlert({
        //         type: 'error',
        //         message: 'Validation Failed',
        //         sub: errorMessages.join(' | '),

        //     });
        //     return;
        // }


        if (isvalid) {
            const unserfound = (data.registrations as User[]).find(
                (user) => user.email === email && user.password === password
            );

            if (unserfound) {
                console.log("user exist")
                setAlert({
                    message: 'Congratulations!',
                    sub: 'You have successfully created your account! ',
                    type: 'success'
                })
            }
            else {
                console.log("user does not exist")
                setAlert({
                    message: 'Failed',
                    sub: 'user not exit ',
                    type: 'error'
                })
            }
        }


    };

    return (
        <div className='flex'>
            <div className="side-picture h-screen w-1/2 ">
                <img src={image} alt="" className='w-screen' />

            </div>
            <div className=" w-1/2  items-center justify-center">
                <div className=" fixed z-10 w-1/2">
                    {alert && (
                        <Alert
                            type={alert.type}
                            message={alert.message}
                            subMessage={alert.sub}
                            onClose={() => setAlert(null)}

                        />
                    )}
                </div>
                <div className=" h-screen flex flex-col items-center justify-center ">

                    <h1 className='text-6xl font-bold '>Log in </h1>
                    <span className='text-gray-400 text-xl'>Glad to see you again</span>


                    <form onSubmit={handleSubmit} className='flex pt-10 flex-col  w-2/3 pb-5 w-1/2 '>

                        <Input
                            inputId="email"
                            labelText="Email"
                            type="email"
                            value={email}
                            onChange={(value: string) => setEmail(value)}
                            placeholderText=" Write your email"
                            min={5}
                            errors={error.email} // Pass email error
                        //supportiveText="Enter a valid email address"

                        />
                        {/* <input type="Email" value={email} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setemail(e.target.value)} placeholder=" Write your email" className='p-2  text-gray-400 bg-white  rounded-xl  border-2 border-gray-300' /> */}

                        <Input
                            inputId="password"
                            labelText="password"
                            type="password"
                            value={password}
                            onChange={(value: string) => setPassword(value)}
                            placeholderText=" Write your password"
                            min={8}
                            supportiveText={
                                error.password
                                    ? undefined
                                    : "Minimum 8 characters with at least one capital letter and one digit"
                            }
                        />
                        {error.password && (
                            <span className="error text-xs" style={{ color: "red" }}>{error.password}</span>
                        )}


                        {/* <input type="password" value={password} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)} placeholder="Write your password" name="" id="password" className='p-2 text-gray-400  bg-white  rounded-xl  border-2 border-gray-300' /> */}

                        <Button variant='primary-m' className='p-4 mt-6' >
                            Login
                        </Button>
                    </form>
                    <span className='flex '><h2 className='text-gray-400'>New here? </h2>
                        <a href="# " className='text-black-400 ml-2'>Create an account</a></span>

                </div>
            </div>
        </div >
    )
}

export default Login