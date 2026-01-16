import React from 'react';
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";

type Props = {
    children: React.ReactNode;
}

const Layout = ({children}: Props) => {
    return (
        <div className={'mx-auto'}
            style={{
                maxWidth: '1280px'
            }}
        >
            <Navbar/>
            {children}
            <Footer/>
        </div>
    );
};

export default Layout;