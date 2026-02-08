import Image from "next/image";
import Link from "next/link";
import login from "./images/login.png";
import register from "./images/add.png";
import style from "./header.module.css";
import { ButtonGroup } from "primereact/buttongroup";
import { HeaderLogout } from "./HeaderLogout";
import type { JWTPayload } from "@/lib/auth";

export default function Header({ user }: { user: JWTPayload | null }) {
  return (
    <div className={"flex justify-between items-center px-10 " + style.header}>
      <div>
        <Link href="/">
          <Image className="my-2" src="/logoipsum-330.png" alt="logo" width={300} height={50} />
        </Link>
      </div>
      <nav className="">
        <ButtonGroup>
          <Link href="/services" className={"text-lg p-button p-button-lg " + style.navLinkFirst}>
            Services
          </Link>
          <Link href="/countries" className={"text-lg p-button p-button-lg " + style.navLinkSecond}>
            Countries
          </Link>
          <Link href="/about" className={"text-lg p-button p-button-lg " + style.navLinkThird}>
            About
          </Link>
        </ButtonGroup>
      </nav>

      <div className={"w-1/8 " + style.login}>
        {user ? (
          <span className="flex items-center gap-3">
            <Link
              href="/profile"
              className={"text-lg p-button p-button-outlined " + style.navLinkFirst}
            >
              {user.name}
            </Link>
            <HeaderLogout />
          </span>
        ) : (
          <>
            <Link
              href="/register"
              className={"flex justify-between text-lg p-button p-button-outlined mr-2 " + style.loginLink}
            >
              Register
              <Image className={style.loginImg} src={register} alt="register" />
            </Link>
            <Link
              href="/login"
              className={"flex justify-between text-lg p-button p-button-warning " + style.loginLink}
            >
              Login
              <Image className={style.loginImg} src={login} alt="login" />
            </Link>
          </>
        )}
      </div>
    </div>
  );
}