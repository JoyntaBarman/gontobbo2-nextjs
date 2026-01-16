/* eslint-disable @next/next/no-img-element */

import React, {useContext, useEffect} from 'react';
import AppMenuitem from './AppMenuitem';
import { LayoutContext } from './context/layoutcontext';
import { MenuProvider } from './context/menucontext';
import Link from 'next/link';
import { AppMenuItem } from '@/types';
import {signOut, useSession} from "next-auth/react";
import {UserRole} from "@/types/next-auth";
import {GlobalContext} from "@/provider/context/globalContext";
import {Button} from "primereact/button";
import {useRouter} from "next/navigation";

type MenuItems = {
    super_admin: AppMenuItem[];
    admin: AppMenuItem[];
    writer: AppMenuItem[];
    user: AppMenuItem[];
}

const AppMenu = () => {
    const { layoutConfig } = useContext(LayoutContext);
    const {data: session, status } = useSession();
    const router = useRouter();
    const {startGlobalLoading, endGlobalLoading} = useContext(GlobalContext);


    const navigationItem = {
        supperAdminDashboard: {
            label: 'supper Admin Dashboard',
            items: [
                {
                    label: 'Dashboard',
                    icon: 'pi pi-fw pi-home',
                    to: '/super-admin/dashboard'
                },
                {
                    label: 'Users',
                    icon: 'pi pi-fw pi-users',
                    to: '/super-admin/users'
                },
                {
                    label: 'Roles',
                    icon: 'pi pi-fw pi-id-card',
                    to: '/super-admin/roles'
                },
                {
                    label: 'MCQ',
                    icon: 'pi pi-fw pi-question-circle',
                    items: [
                        {
                            label: "Approve",
                            icon: 'pi pi-fw pi-check-circle',
                            to: '/super-admin/mcq/approve'
                        },
                        {
                            label: "Create",
                            icon: 'pi pi-fw pi-file-plus',
                            to: '/super-admin/mcq'
                        },

                    ]
                },
                {
                    label: 'Short Question',
                    icon: 'pi pi-fw pi-question-circle',
                    to: '/super-admin/short-question'
                },
                {
                    label: 'Blog',
                    icon: 'pi pi-fw pi-file',
                    to: '/super-admin/blog'
                },
                {
                    label: 'Exam',
                    icon: 'pi pi-fw pi-file',
                    to: '/super-admin/exam'
                }
            ]

        },
        adminDashboard: {
            label: 'admin Dashboard',
            icon: 'pi pi-fw pi-home',
            to: '/admin'
        },
    }

    const menuItems : MenuItems  = {
        super_admin: [
            navigationItem.supperAdminDashboard,
        ],
        admin: [
            navigationItem.adminDashboard,
        ],
        writer: [
        ],
        user: [
        ]
    }

    console.log("session", session);



    useEffect(() => {
        if (status !== 'loading' && !session){
            router.push('/');
        }
    }, [session]);

    if (status === 'loading' ) {
        return "loading...";
    }


    const model: AppMenuItem[] = menuItems[session?.user?.role as "super_admin" | "admin" | "writer" | "user"]
    // const model: AppMenuItem[] = []

    return (
        <MenuProvider>
            <ul className="layout-menu">
                {model.map((item, i) => {
                    return !item?.seperator ? <AppMenuitem item={item} root={true} index={i} key={item.label} /> : <li className="menu-separator"></li>;
                })}

                {/*<Link href="https://blocks.primereact.org" target="_blank" style={{ cursor: 'pointer' }}>*/}
                {/*    <img alt="Prime Blocks" className="w-full mt-3" src={`/layout/images/banner-primeblocks${layoutConfig?.colorScheme === 'light' ? '' : '-dark'}.png`} />*/}
                {/*</Link>*/}
            </ul>
            <div>
                <Button label="Logout" onClick={() => {
                    signOut().then()
                }} />
            </div>
        </MenuProvider>
    );
};

export default AppMenu;
