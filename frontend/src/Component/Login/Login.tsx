import { useState } from 'react'
import image from '../../assets/side-picture.png'
//import { useNavigate } from 'react-router-dom'
import Input from '../input/Input'
import { Button } from '../Button'
import Alert from '../../hooks/Alertfile'
//import { useAlert } from '../../hooks/usealert'

function Login() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string; sub?: string } | null>(null);


    // const navigation = useNavigate();
    function checkPassword(password: string) {
        let valid = [0, 0];
        for (let i of password) {
            if (/^[0-9]$/.test(i))
                valid[0] = 1;
            else if (/^[A-Z]$/.test(i))
                valid[1] = 1;
        }
        return valid[0] && valid[1];
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!checkPassword(password)) {
            setAlert({
                type: 'error',
                message: 'Invalid Password!',
                sub: 'Must include 1 uppercase letter and 1 digit.',
            });
            return;
        }

        setAlert({
            type: 'success',
            message: 'Login Successful!',
            sub: 'Welcome back 👋',
        });
    };

    return (
        <div className='flex'>
            <div className="side-picture h-screen w-1/2 ">
                <img src={image} alt="" className='w-screen' />

            </div>
            <div className=" w-1/2  items-center justify-center">
                {alert && (
                    <Alert
                        type={alert.type}
                        message={alert.message}
                        subMessage={alert.sub}
                        onClose={() => setAlert(null)}
                    />
                )}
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
                        />

                        {/* <input type="password" value={password} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)} placeholder="Write your password" name="" id="password" className='p-2 text-gray-400  bg-white  rounded-xl  border-2 border-gray-300' /> */}
                        <span className='text-gray-400 mb-6'>Minimum 8 characters with at least 1 capital letter and 1 digit</span>
                        <Button variant='primary-m' className='p-4' >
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