import { Outlet, Link, useLoaderData, Form, redirect, NavLink, useNavigation, useSubmit, useParams, useLocation, } from "react-router-dom";
import { getContacts, createContact } from "../contacts";
import { NavBarStyled } from "../theme";
import { ButtonCom } from "../component";
import { TbPaintFilled, TbLogin } from 'react-icons/tb'
import { AiOutlineHome } from 'react-icons/ai'
import MyanmarFlag from '../../assets/myanmarflag.svg'
import SignUp from '../../assets/signup.svg'
import Paint from '../../assets/paint.svg'

import { TextCom } from "../component/TextCom";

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
  // const { contacts, q } = useLoaderData()
  const navigation = useNavigation();
  const submit = useSubmit();
  const {id:hideNavBar} = useParams();

  const searching =
    navigation.location &&
    new URLSearchParams(navigation.location.search).has(
      "q"
    );

  // useEffect(() => {
  //   document.getElementById("q").value = q;
  // }, [q]);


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
              <div className="logo-group">
                <img src={MyanmarFlag} alt="" className="img-fluid" style={{maxWidth:'20%'}}/>
                <ButtonCom icon={<img src={Paint} alt="" className="img-fluid" width={20}/>
                }>Theme</ButtonCom>
              </div>
            </div>
          </div>
          <div className="col-md-4"></div>
          <div className="col-md-4 d-flex align-items-center justify-content-end">
            <div className="function-group">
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

        {/* <h1>YC Company API TEST</h1> */}
        {/* <div>
          <Form id="search-form" role="search">
            <input
              id="q"
              className={searching ? "loading" : ""}
              aria-label="Search contacts"
              placeholder="Search"
              type="search"
              name="q"
              defaultValue={q}
              onChange={(event) => {
                const isFirstSearch = q == null;
                submit(event.currentTarget.form, {
                  replace: !isFirstSearch,
                });
              }}
            />
            <div
              id="search-spinner"
              aria-hidden
              hidden={!searching}
            />
            <div
              className="sr-only"
              aria-live="polite"
            ></div>
          </Form>
          <Form method="post">
            <button type="submit">New</button>
          </Form>
        </div> */}
        {/* <nav>

          <NavLink
            to={`/`}
            className={({ isActive, isPending }) =>
              isActive
                ? "active"
                : isPending
                  ? "pending"
                  : ""
            }
          >Login</NavLink>
          <NavLink
            to={`/register`}
            className={({ isActive, isPending }) =>
              isActive
                ? "active"
                : isPending
                  ? "pending"
                  : ""
            }
          >Register</NavLink>
          <NavLink
            to={`/bank-info`}
            className={({ isActive, isPending }) =>
              isActive
                ? "active"
                : isPending
                  ? "pending"
                  : ""
            }
          >Bank Info</NavLink>
          <NavLink
            to={`/memberplan`}
            className={({ isActive, isPending }) =>
              isActive
                ? "active"
                : isPending
                  ? "pending"
                  : ""
            }
          >Member Plan/Type</NavLink>
          <NavLink
            to={`/membertype-leave`}
            className={({ isActive, isPending }) =>
              isActive
                ? "active"
                : isPending
                  ? "pending"
                  : ""
            }
          >Member Type Leave/Shop Level</NavLink>
        </nav> */}

      </NavBarStyled>

      <div id="" className={
        navigation.state === "loading" ? "loading" : ""
      }>
        <Outlet />
      </div>
    </>
  );
}