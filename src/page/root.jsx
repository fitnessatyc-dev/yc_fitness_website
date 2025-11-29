import { Outlet, Link, useLoaderData, Form, redirect, NavLink, useNavigation, useSubmit, useParams, useLocation, } from "react-router-dom";
import { NavBarStyled } from "../theme";
import { ButtonCom } from "../component";
import { TbPaintFilled, TbLogin } from 'react-icons/tb'
import { AiOutlineHome } from 'react-icons/ai'
import MyanmarFlag from '../../assets/myanmarflag.svg'
import SignUp from '../../assets/signup.svg'
import Paint from '../../assets/paint.svg'

import { TextCom } from "../component/TextCom";
import { useDispatch, useSelector } from "react-redux";
import { setTheme } from "../store";
import { useState } from "react";

export async function loader({ request }) {
  // const url = new URL(request.url);
  // const q = url.searchParams.get("q");
  // const contacts = await getContacts(q);
  // return { contacts, q };
  return null;
}
export async function action() {
  const contact = await createContact();
  return redirect(`/contacts/${contact.id}/edit`);
}

export default function Root() {
  const navigation = useNavigation();
  const submit = useSubmit();
  const {id:hideNavBar} = useParams();
  const dispatch = useDispatch();
  const currentTheme = useSelector((state) => state.theme.current)


  const searching =
    navigation.location &&
    new URLSearchParams(navigation.location.search).has(
      "q"
    );

  const toggleThemeFun = (e) => {
    dispatch(setTheme(e.target.value))
  }


  return (
    <>
     
      <NavBarStyled className={`container-fluid ${hideNavBar ? 'd-none' : ''}`}>
        <div className="row">
          <div className="col-md-4">
            <div className="d-flex justify-content-around align-items-center">
              <Link to={'/'}>
                <div className="logo-group">
                  <TextCom color='white'>Logo</TextCom>
                </div>
              </Link>
            </div>
          </div>
          <div className="col-md-4"></div>
          <div className="col-md-4 d-flex align-items-center justify-content-end">
            <div className="function-group">
              <select value={currentTheme} onChange={(e) => toggleThemeFun(e)} className="theme-select">
                <option value="light">Light</option>
                <option value="dark">Dark</option>
                <option value="pink">Pink</option>
              </select>
              <Link to={'/'}>
              <ButtonCom icon={<AiOutlineHome size={20} />} className='circle'/>
              </Link>
              <Link to={'/login'}>
                <ButtonCom icon={<TbLogin size={20} />}>Login</ButtonCom>
              </Link>
              <Link to={'/register'}>
                <ButtonCom icon={<img src={SignUp} className="img-fluid" width={20} />} >Sign Up</ButtonCom>
              </Link>
            </div>
          </div>
        </div>

      </NavBarStyled>

      <div id="" className={
        navigation.state === "loading" ? "loading" : ""
      }>
        <Outlet />
      </div>
    </>
  );
}