import {Navbar as HeroNavbar, NavbarBrand, NavbarContent, NavbarItem, Link, Button} from "@heroui/react";
import { useContext, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../Context/AuthContext";


export default function Navbar() {

let {isLoggedIn,setIsLoggedIn, setUserData} = useContext(AuthContext)

const navigate =useNavigate();

function logOut(){
  localStorage.removeItem('token');
  setIsLoggedIn(null);
  setUserData(null);
  navigate('/login')
}
  return <> 
   <HeroNavbar>
      <NavbarBrand>
        <NavLink className="font-bold text-inherit cursor-pointer " to={'/'} >LinkedPosts</NavLink>
      </NavbarBrand>
      <NavbarContent justify="end" >
        {isLoggedIn?              <NavbarItem className="cursor-pointer" onClick={logOut}>
Logout
        </NavbarItem>:    <> <NavbarItem>
         <NavLink lassName="cursor-pointer" to={'/register'}>Sign Up</NavLink>
        </NavbarItem>
             <NavbarItem>
         <NavLink lassName="cursor-pointer" to={'/login'}>Sign In</NavLink>
        </NavbarItem> </> 
         }
    
    

      </NavbarContent>
    </HeroNavbar>
  </>
}
