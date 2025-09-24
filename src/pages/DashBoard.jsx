import { Link, useNavigate } from 'react-router-dom'
import bg from '../assets/bg.png'
import { motion } from 'motion/react'
import axios from 'axios'
export default function DashBoard(){
    const navigate = useNavigate()
    const handleLogOut = async()=>{
        const result = await axios.post('http://localhost:3000/user/logOut')
        if(result.status!=200){
            alert("Logout failed")
        }else{
            navigate('/')
        }
    }
    return(
        <motion.div style={{ backgroundImage: `url(${bg})` }} className=' h-screen w-screen text-[#ffffff] overflow-x-hidden'>
            <motion.nav className='h-[10vh] w-[100%] flex justify-between items-center px-10'>
                <motion.div>
                    <motion.h2 className='text-[1.5rem] font-bold tracking-tight'>Path:</motion.h2>
                    <motion.h3 className='text-xl font-bold tracking-tight hover:cursor-pointer hover:scale-125 duration-500'>root/</motion.h3>
                </motion.div>
                <motion.h1 className='text-4xl font-bold tracking-tight hover:cursor-pointer hover:scale-125 duration-500'>DashBoard</motion.h1>
                <motion.h3 onClick={handleLogOut} className='text-xl font-bold tracking-tight hover:cursor-pointer hover:scale-125 duration-500 '>LogOut</motion.h3>
            </motion.nav>
        </motion.div>
    )
}