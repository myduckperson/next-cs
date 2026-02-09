import Image from "next/image";
import Link from "next/link";
import style from "./header.module.css";
import { ButtonGroup } from "primereact/buttongroup";
import { HeaderLogout } from "./HeaderLogout";
import type { JWTPayload } from "@/lib/auth";
import { getI18n } from "@/lib/i18n";

export default async function Header({ user }: { user: JWTPayload | null }) {
  const { t } = await getI18n();
  return (
    <div className={"flex justify-between items-center px-10 " + style.header}>
      <div>
        <Link href="/">
          <Image
            className="my-2"
            src="/logoipsum-330.png"
            alt={t("common.logoAlt")}
            width={300}
            height={50}
          />
        </Link>
      </div>
      <nav className="">
        <ButtonGroup>
          <Link href="/services" className={"text-lg p-button p-button-lg " + style.navLinkFirst}>
            {t("common.services")}
          </Link>
          <Link href="/countries" className={"text-lg p-button p-button-lg " + style.navLinkSecond}>
            {t("common.countries")}
          </Link>
          <Link href="/about" className={"text-lg p-button p-button-lg " + style.navLinkThird}>
            {t("common.about")}
          </Link>
        </ButtonGroup>
      </nav>

      <div className="flex items-center gap-3">
        {user ? (
          <>
            <Link href="/profile" className={style.authBtn + " " + style.authBtnSecondary}>
              {user.name}
            </Link>
            <HeaderLogout label={t("common.logOut")} />
          </>
        ) : (
          <>
            <Link href="/register" className={style.authBtn + " " + style.authBtnSecondary}>
              {t("common.register")}
            </Link>
            <Link href="/login" className={style.authBtn + " " + style.authBtnPrimary}>
              {t("common.logIn")}
            </Link>
          </>
        )}
      </div>
    </div>
  );
}