"use client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faX } from "@fortawesome/free-solid-svg-icons";
import { sourceCodePro } from "@/app/ui/fonts";
import { useEffect, useState } from "react"
import PropTypes from "prop-types";
import Image from "next/image";

function createNavItem(name: string, number: string, link: string) {
    return <p style={{color: "white"}}><b style={{color: "var(--primary"}}>{number}</b> <a href={link}><b>{name}</b></a></p>
}

function insertRedChar(char: string) {
    return <b style={{color: "var(--primary)"}}>{char}</b>
}

const NavBar = (props: any) => {
    return (
        <div className={`${sourceCodePro.className} container flex sticky z-[1] top-2 gap-[30px]`}>
            <a href={'/'}>
                <Image
                    src={"/logov2.png"}
                    width={50}
                    height={50}
                    className="header-logo"
                    alt="Site logo"
                />
            </a>
            <div>
                <p className="text-[0.90rem]" style={{color: "white"}}><b>{insertRedChar("[")}www{insertRedChar(".")}cjcocokrisp{insertRedChar(".")}dev{insertRedChar("]")}</b></p>
            </div>
            <div className="flex text-[0.85rem] gap-8 ml-auto">
                {createNavItem("About", "01.", "/#about")}
                {createNavItem("Experience", "02.", "/#about")}
                {createNavItem("Projects", "03.", "/#about")}
                {createNavItem("Talks", "04.", "/#about")}
                {createNavItem("Apps", "05.", "/#about")}
                {createNavItem("Contact", "06.", "/#about")}
            </div>
        </div>
      );
}

NavBar.proptypes = {
    alt: PropTypes.bool,
}

export default NavBar;