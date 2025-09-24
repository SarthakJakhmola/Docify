import { easeIn, motion, spring } from 'motion/react'
import bg from '../assets/bg.png'
import heroImage from '../assets/homeImage.png'
import { useNavigate } from 'react-router-dom'
export default function Home(){
    const navigate = useNavigate()
    const handleClick = ()=>{
        navigate("/auth")
    }
    return(
        <motion.div style={{ backgroundImage: `url(${bg})` }} className=' h-screen w-screen text-[#ffffff] flex flex-col justify-center items-center overflow-hidden'>
            <motion.div className='heading text-5xl font-bold tracking-tight flex flex-col items-center' initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.1,stiffness:50,damping:18,type:spring}}>
                <motion.h1 >Manage your cloud files easily,</motion.h1>
                <motion.h1>privately and securely with MyBox</motion.h1>
            </motion.div>
            <motion.button onClick={handleClick} initial={{opacity:0}} animate={{opacity:1}} className="bg-[#4954fd] text-2xl p-3 mt-2 rounded-3xl hover:cursor-pointer hover:bg-[#414dd8] mb-5">Get Started</motion.button>
            <motion.img src ={heroImage} initial={{opacity:0, scale:0.25}} animate={{opacity:1,scale:1}} transition={{ delay:0.5, duration:0.8,ease:easeIn}}  className='h-[500px] w-[700px]' alt="Image" />
        </motion.div>
    )
}