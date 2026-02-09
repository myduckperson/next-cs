import Image from "next/image";
import Link from "next/link";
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

      <div className="flex items-center gap-3">
        {user ? (
          <>
            <Link href="/profile" className={style.authBtn + " " + style.authBtnSecondary}>
              {user.name}
            </Link>
            <HeaderLogout />
          </>
        ) : (
          <>
            <Link href="/register" className={style.authBtn + " " + style.authBtnSecondary}>
              Register
            </Link>
            <Link href="/login" className={style.authBtn + " " + style.authBtnPrimary}>
              Log in
            </Link>
          </>
        )}
      </div>
    </div>
  );
}