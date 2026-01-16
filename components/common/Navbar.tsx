'use client'
import React, {useContext, useRef, useState} from 'react';
import Link from "next/link";
import {StyleClass} from "primereact/styleclass";
import {NodeRef} from "@/types";
import {classNames} from "primereact/utils";
import {Ripple} from "primereact/ripple";
import {Button} from "primereact/button";
import {LayoutContext} from "@/layout/context/layoutcontext";
import {Toast} from "primereact/toast";
import {MenuItem} from "primereact/menuitem";
import {Menubar} from "primereact/menubar";
import {signIn, signOut, useSession} from "next-auth/react";
import {Avatar} from "primereact/avatar";

const Navbar = () => {
    const [isHidden, setIsHidden] = useState(false);
    const [activeLinkId, setActiveLinkId] = useState(1);
    const menuRef = useRef<HTMLElement | null>(null);

    const toggleMenuItemClick = () => {
        setIsHidden((prevState) => !prevState);
    };

    const {data: session} = useSession();

    const navlinks = [
        {
            id: 1,
            label: 'Home',
            to: '/'
        },
        {
            id: 2,
            label: 'MCQ',
            to: '/mcq'
        },
        {
            id: 3,
            label: 'Short Question',
            to: '/short-question'
        },
        {
            id: 4,
            label: 'Blog',
            to: '/blog'
        },
        // {
        //     id: 5,
        //     label: 'About',
        //     to: '/about'
        // },
        // {
        //     id: 6,
        //     label: 'Contact Us',
        //     to: '/contact'
        // }
    ]

    return (
        <nav className={'flex justify-content-center sticky z-5 w-full top-0 left-0 surface-ground'}
             // style={{
             //     maxWidth: '1440px'
             // }}
        >
            <div
                className="py-2 bg-gray-800 w-full px-4 mx-0 flex align-items-center justify-content-between relative lg:static"
                style={{
                    maxWidth: '1440px'
                }}
            >
                <Link href="/" className="flex align-items-center">
                    <img src={`/images/logo.png`}
                         alt="Sakai Logo" height="36" className="mr-0 lg:mr-2"/>
                </Link>
                <StyleClass nodeRef={menuRef as NodeRef} selector="@next" enterClassName="hidden"
                            leaveToClassName="hidden" hideOnOutsideClick>
                    <i ref={menuRef} className="pi pi-bars text-4xl cursor-pointer block lg:hidden text-700"></i>
                </StyleClass>
                <div
                    className={classNames('align-items-center surface-0 bg-gray-800 flex-grow-1 justify-content-between lg:justify-content-center hidden lg:flex absolute lg:static w-full left-0 px-6 lg:px-0 z-2', {hidden: isHidden})}
                    style={{top: '100%'}}>
                    <div
                        className="list-none p-0 m-0 flex lg:align-items-center  select-none flex-column lg:flex-row cursor-pointer gap-4">
                        {
                            navlinks.map((link, index) => (
                                <Link href={link.to}
                                      key={index}
                                      className={`${activeLinkId === link.id ? 'text-primary' : 'text-white hover:text-primary'}`}
                                >
                                    {link.label}
                                </Link>
                            ))
                        }
                        <div
                            className={classNames(`flex lg:hidden justify-content-between border-top-1 lg:border-top-none surface-border hidden py-3 lg:py-0 mt-3 lg:mt-0`, {hidden: isHidden})}>
                            {
                                session ? (
                                        <Avatar image={session?.user?.image} shape="circle"/>
                                    ) :
                                    (
                                        <Button label="Sign In" text rounded
                                                onClick={() => {
                                                    signIn('google').then();
                                                }}
                                                className="border-none font-light line-height-2 text-blue-500 white-space-nowrap"></Button>
                                    )
                            }

                        </div>
                    </div>

                </div>
                <div
                    className={classNames(`hidden lg:flex justify-content-between lg:block border-top-1 lg:border-top-none surface-border hidden py-3 lg:py-0 mt-3 lg:mt-0`, {hidden: isHidden})}>
                    {
                        session ? (
                                <Avatar image={session?.user?.image} shape="circle"/>
                            ) :
                            (
                                <Button label="Sign In" text rounded
                                        onClick={() => {
                                            signIn('google').then();
                                        }}
                                        className="border-none font-light line-height-2 text-blue-500 white-space-nowrap"></Button>
                            )
                    }
                </div>
            </div>

        </nav>
    );
};

export default Navbar;