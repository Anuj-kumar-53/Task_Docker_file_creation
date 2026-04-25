import React from 'react'
import { useState } from 'react'
import About from '../About'
import Home from '../Home'
import Help from '../Help'
import Contact from '../Contact'
function Layout() {
const [current,setcurrent] = useState('home')

  return (
    <div className='flex flex-col   justify-between h-screen'>
        <nav className='flex justify-center p-2'>
            <div className='border flex justify-center p-4 gap-8 px-20 rounded-full bg-black text-white font-2xl'>

            <button onClick={()=>{setcurrent('home')}}> home </button> 
            <button onClick={()=>{setcurrent('about')}}> about </button> 
            <button onClick={()=>{setcurrent('help')}}> help </button> 
            <button onClick={()=>{setcurrent('contact')}}> contact </button> 
          
            </div>
            
        </nav>
    {current == 'home' && (

        <section className='text-black'>
            <Home/>
        </section>
    )}
    {current == 'about' && (
        
        <section className='text-black'>
            <About/>
            
        </section>
    )}
    {current == 'help' && (

        <section className='text-black'>
            <Help/>
        </section>
    )}
    {current == 'contact' && (

        <section className='text-black'>
            <Contact/>
        </section>
    )}

    






        <footer className=''>
            <div className='grid grid-cols-3   bg-black h-[20vh] text-white text-small'>
                <div className='grid justify-center items-center'>

                <ol type="1" >
                    <li>home</li>
                    <li>about</li>
                    <li>help</li>
                    <li>contact</li>
                    
                </ol>
                </div>


                <div className='grid justify-center items-center'>

                <ol>
                    <li>instagram</li>
                    <li>linkdin</li>
                    <li>leetcode</li>
                    <li>github</li>
                </ol>
                </div>

                <div className='grid justify-center items-center'>


                <ol>
                    <li>blogs</li>
                    <li>content</li>
                    <li>extra</li>
                    <li>features</li>
                </ol>
                </div>

            </div>
        </footer>
    </div>
  )
}

export default Layout