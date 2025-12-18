import { motion } from 'framer-motion'
import React from 'react'
import { assets } from '../assets/assets'
import { FaGithub } from "react-icons/fa";
import { IoMdMailUnread } from "react-icons/io";
import { TbBrandLinkedinFilled } from "react-icons/tb"


const About = () => {
   return (
      <motion.div initial={{ opacity: 0, y: 50 }}
         whileInView={{ opacity: 1, y: 0 }}
         transition={{ duration: 0.6, ease: 'easeOut' }}
         viewport={{ once: true }}

         id='about'
         className='py-20'
      >
         <div className='container mx-0 px-6'>
            <h2 className='text-3xl font-bold text-center mb-4'>About <span className='text-purple'> Me</span></h2>
            <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>Get to know more about my background and passion</p>


            {/* image + about */}
            <div className=' flex flex-col md:flex-row'>

               {/* image */}

               <div className='md:w-1/2 rounded-2xl overflow-hidden ml-[50px]'>

                  <motion.img
                     initial={{ opacity: 0, y: 50 }}
                     whileInView={{ opacity: 1, y: 50 }}
                     transition={{ duration: 0.9, ease: 'easeOut' }}
                     viewport={{ once: false, amount: 0.2 }}
                     className='h-dvh  '

                     src={assets.myPhoto} alt="profile" />
               </div>

               {/* text containt */}


               <motion.div initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 50 }}
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                  viewport={{ once: false, amount: 0.2 }}
                  className='md:w-1/2'
               >
                  <div className='rounded-2xl p-5 '>
                     <h3 className='text-3xl font-semibold mb-6'>My Journey</h3>
                     <p className="text-gray-200 mb-12">
                        I am a passionate and dedicated aspiring software developer currently learning and growing at NavGurukul.
                        I started my journey with HTML, CSS, and JavaScript, and over time I have built a strong foundation in core JavaScript concepts like arrays, objects, functions, DOM, and problem-solving.
                        I enjoy building responsive and interactive web pages and understanding how things work behind the scenes.
                     </p>

                     <p>
                        I am continuously working on improving my coding logic, communication skills, and confidence, especially in speaking English and applying concepts in real projects.
                        I believe that consistency, practice, and curiosity are the keys to becoming a better developer.

                        I am self-motivated, eager to learn new technologies like React, Node.js, and DSA, and my long-term goal is to become a skilled full-stack developer and work at a reputed MNC while creating meaningful solutions through technology.
                     </p>

                     <div className='flex gap-3.5 items-center mt-4'>

                        <div className='flex space-x-4'>
                           <a href="https://www.linkedin.com/in/tanya-singh-1b30b1337/" className=' w-15 h-15 rounded-full bg-dark-100 flex items-center justify-center  hover:bg-purple hover:text-white transition duration-300'>

                              <TbBrandLinkedinFilled className='text-4xl' />
                           </a>
                           <a href="https://github.com/tanyasingh123456" className='w-15 h-15 rounded-full bg-dark-100 flex items-center justify-center  hover:bg-purple hover:text-white transition duration-300'>

                              <FaGithub className='text-4xl' />
                           </a>

                           <a href="" className='w-15 h-15 rounded-full bg-dark-100 flex items-center justify-center  hover:bg-purple hover:text-white transition duration-300'>

                              <IoMdMailUnread className='text-4xl' />
                           </a>

                        </div>
                     </div>





                  </div>
               </motion.div>

            </div>
         </div>


      </motion.div>
   )
}

export default About