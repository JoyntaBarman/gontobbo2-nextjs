'use client'
import React from 'react';
import {SessionProvider} from "next-auth/react";
import {GlobalProvider} from "@/provider/context/globalContext";

type Props = {
    children: React.ReactNode;
}

const RootProvider = ({children}: Props) => {
    return (
        <div>
            <SessionProvider>
                <GlobalProvider>
                    {children}
                </GlobalProvider>
            </SessionProvider>
        </div>
    );
};

export default RootProvider;