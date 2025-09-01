'use client'

import Image from "next/image";
import Link from "next/link";
import Input from "../ui/input";
import Button from "../ui/button";
import { Menu, Search, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useHeaderHeigth } from "@/src/store";

export default function Header() {

    const [show, setShow] = useState(false)
    const { headerHeight, setHeaderHeight } = useHeaderHeigth();
    const headerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        console.log(headerRef.current?.clientHeight);
        setHeaderHeight(headerRef.current?.clientHeight || 0)
    }, [setHeaderHeight, headerHeight])


    const links = [
        {
            label: 'Home',
            href: '/'
        },

        {
            label: 'About',
            href: '/',
        },

        {
            label: 'Service',
            href: '/'
        },

        {
            label: 'Contact',
            href: '/'
        }
    ]


    return (
        <>
            <header ref={headerRef} className={`${show && "fixed w-screen z-50"} flex items-center justify-between px-5 lg:px-32 py-5 bg-[var(--yellow-secondary)]`}>

                <Image src="/image/logo.png" alt="" width={175} height={175} />

                <nav className="hidden lg:block">
                    <ul className="hidden lg:flex items-center gap-10">
                        {
                            links.map((l, index) => <li key={index}><Link href={l.href} className="text-xl text-white font-medium">{l.label}</Link></li>)
                        }
                    </ul>

                </nav>

                <form action="" className="hidden lg:flex items-center">
                    <Input placeholder="Search.." />
                    <Button variant="form-submit">{<Search />}</Button>
                </form>

                <Button variant="outlined" className="lg:hidden" onClick={() => setShow(true)}>{<Menu />}</Button>

            </header>

            {
                show && <>
                    <div className="block lg:hidden fixed z-50 w-[50dvw] h-screen top-0 left-0 bg-[var(--yellow-secondary)]">
                        <nav>
                            <ul>
                                {
                                    links.map((l, index) => <li key={index} className="px-5 py-3 hover:bg-[var(--yellow-primary)]"><Link className="text-xl text-white font-medium" href={l.href}>{l.label}</Link></li>)
                                }

                            </ul>
                        </nav>
                    </div>

                    <div className="block lg:hidden fixed z-40 bg-slate-950 opacity-75 w-screen h-screen" onClick={() => setShow(false)}></div>

                </>
            }


        </>

    )
}