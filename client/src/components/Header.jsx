import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logoImg from '../assets/logo.png'
import userImg  from '../assets/user.png'
import {FaBars, FaBarsStaggered} from "react-icons/fa6"
import {FaSearch} from "react-icons/fa"
import {RiUserLine} from "react-icons/ri"

const Header = () => {

    const [menuOpended, setMenuOpened] = useState(false)
    const [showSearch, setshowSearch] = useState(false)

  return (
    <header>
        {/* LOGO */}
        <div className="flex flex-1">
            <Link to={'/'} className='bold-22 xl:bold-28 flex items-end gap-1'>
                <img src={logoImg} alt="" className='hidden sm:block h-9'/>
                <div className="sm:relative top-1 5">Bookyyy <span className='text-secondary'><a href="" className=""></a></span></div>
            </Link>
        </div>
        {/* NAVBAR FOR MOBILE & DESKTOP */}
        <div className="flex-1">
            <Navbar setMenuOpened={setMenuOpened} containerStyles={`${menuOpended ? "flex" : "hidden"}`}/>
        </div>
        
    </header>
  )
}

export default Header
