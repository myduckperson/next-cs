import Image from "next/image";
import Link from "next/link";
import login from "./images/login.png";
import register from "./images/add.png";
import style from "./header.module.css";

import { ButtonGroup } from 'primereact/buttongroup';
import { Divider } from 'primereact/divider';

export default function Header(){


    return(
    <div className={"flex justify-between items-center px-10 " + style.header}>
        <div>
            <Image className="my-2" src={"/logoipsum-330.png"} alt="logo" width={300} height={50}/>
        </div>
        <nav className="">
            <ButtonGroup>
                <Link href="/services" className={"text-lg p-button p-button-lg " + style.navLinkFirst}  >
                    Services
                </Link>
                <Link href="/countries" className={"text-lg p-button p-button-lg " + style.navLinkSecond}  >
                    Countries
                </Link>
                <Link href="/about" className={"text-lg p-button p-button-lg " + style.navLinkThird}  >
                    About
                </Link>

            </ButtonGroup>
        </nav>

        <div className={"w-1/8" + style.login}>
            <Link href={"/login"} className={"flex justify-between text-lg p-button p-button-warning " + style.loginLink}  >
                Login
                <Image className={style.loginImg} src={login} alt="login" />
            </Link>
        </div>
     
    </div>)
}