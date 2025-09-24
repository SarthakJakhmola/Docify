import { useRef, useState } from 'react'
import bg from '../assets/bg.png'
import { motion } from 'motion/react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { setUser, userSlice } from '../features/user/userSlice'
export default function Auth() {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [sign, setSign] = useState(true)
    const handleChangeAuth = () => {
        setSign(!sign)
    }
    const singUpForm = useRef(null)
    const logInForm = useRef(null)
    const handleSignUp=async(e)=>{
        e.preventDefault()
        const form = singUpForm.current
        const signUpData = new FormData(form)
        const dataObj = Object.fromEntries(signUpData.entries())
        const response = await axios.post(`http://localhost:3000/user/signUp`,dataObj,{
            withCredentials:true,
            headers:{
                'Content-Type': 'application/json',
            }
        })
        if(response.status!=200){
            alert("error")
            console.log("error",response)
        }else{
            dispatch(setUser(response.data))
            navigate('/dashboard')
        }
    }
    const handleLogIn=async(e)=>{
        e.preventDefault()
        const form = logInForm.current
        const signUpData = new FormData(form)
        const dataObj = Object.fromEntries(signUpData.entries())
        try{
            const response = await axios.post(`http://localhost:3000/user/logIn`,dataObj,{
            withCredentials:true,
                headers:{
                    'Content-Type': 'application/json',
                    }
                })
            dispatch(setUser(response.data))
            navigate('/dashboard')
        }catch(err){
            alert(err.message)
            console.log(err);
        }
    }
    return (
        <motion.div style={{ backgroundImage: `url(${bg})` }} className='h-screen w-screen  overflow-hidden flex'>
            <motion.div className={`signUp h-screen w-[50%] text-white `} 
            initial={{ opacity: 0 }} animate={{ opacity: sign ? 1 : 0 }} transition={{ duration: 0.7 }}>
                <form onSubmit={handleSignUp} ref={singUpForm} className='w-[100%] h-[100%]  flex flex-col justify-center items-center'>
                    <motion.div className='my-3 flex flex-col'>
                        <motion.label className='font-semibold tracking-tight text-[1.5rem]'>
                            Enter Username
                        </motion.label>
                        <motion.input name='username' type='text' className='mx-2 h-10 w-70 border-2 p-1 text-lg rounded-2xl ' placeholder='Username' />
                    </motion.div>
                    <motion.div className='my-3 flex flex-col'>
                        <motion.label className='font-semibold tracking-tight text-[1.5rem]'>
                            Enter Email
                        </motion.label>
                        <motion.input name='email' type='email' className='mx-2 h-10 w-70 border-2 p-1 text-lg rounded-2xl ' placeholder='Email' />
                    </motion.div>
                    <motion.div className='my-3 flex flex-col'>
                        <motion.label className='font-semibold tracking-tight text-[1.5rem]' >
                            Enter Password
                        </motion.label>
                        <motion.input type='password' name='password' className=' mx-2 h-10 w-70 border-2 p-1 text-lg rounded-2xl' placeholder='Password' />
                    </motion.div>
                    <motion.div className='w-[100%] flex mt-2 justify-center'>
                        <motion.button className='bg-[#4954fd] hover:bg-[#414dd8] text-white py-1 px-2.5 text-2xl rounded-2xl hover:cursor-pointer'>
                            Sign Up
                        </motion.button>
                    </motion.div>
                    <motion.h1 className='mt-4 text-xl font-[550]'>Already have an account?
                        <motion.span className='underline underline-offset-2 cursor-pointer' onClick={handleChangeAuth}>Log In</motion.span>
                    </motion.h1>
                </form>
            </motion.div>
            <motion.div className='logIn h-screen w-[50%] text-white flex'
            initial={{ opacity: 0 }} animate={{ opacity: sign ? 0 : 1 }} transition={{ duration: 0.5 }} >
                <form ref={logInForm} onSubmit={handleLogIn} className='w-[100%] h-[100%]  flex flex-col justify-center items-center'>
                    <motion.div className='my-3 flex flex-col'>
                        <motion.label className='font-semibold tracking-tight text-[1.5rem]'>
                            Enter Email
                        </motion.label>
                        <motion.input name='email' type='email' className='mx-2 h-10 w-70 border-2 p-1 text-lg rounded-2xl focus:bg-transparent' placeholder='Email' />
                    </motion.div>
                    <motion.div className='my-3 flex flex-col'>
                        <motion.label na className='font-semibold tracking-tight text-[1.5rem]' >
                            Enter Password
                        </motion.label>
                        <motion.input name='password' type='password' className='mx-2 h-10 w-70 border-2 p-1 text-lg rounded-2xl' placeholder='Password' />
                    </motion.div>
                    <motion.div className='w-[100%] flex mt-2 justify-center'>
                        <motion.button className='bg-[#4954fd] hover:bg-[#414dd8] text-white py-1 px-2.5 text-2xl rounded-2xl hover:cursor-pointer'>
                            Log In
                        </motion.button>
                    </motion.div>
                    <motion.h1 className='mt-4 text-xl font-[550]'>Do not have an account?
                        <motion.span className='underline underline-offset-2 cursor-pointer' onClick={handleChangeAuth}>Register</motion.span>
                    </motion.h1>
                </form>
            </motion.div>
        </motion.div>
    )
}
