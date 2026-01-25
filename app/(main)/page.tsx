'use client'
import Image from "next/image";
import styles from "../page.module.css";
import {signIn, signOut, useSession} from "next-auth/react";
import {isActionPermitted} from "@/lib/auth.permission";
import Hero from "@/components/Hero";
import {Button} from "primereact/button";

export default function Home() {
    const {data: session} = useSession();

    const actionAllowed = isActionPermitted(session?.user?.role, 'read_user')


    if (session) {
        return (
            <>
                <Hero/>
                <Button onClick={() => {signOut({callbackUrl: '/mcq'}).then((data) => {console.log(data)})}}>Sign Out</Button>
                {/*Signed in as {session?.user?.email} <br/>*/}
                {/*<button onClick={() => signOut()}>Sign out</button>*/}
                {/*{actionAllowed ? 'Allowed' : 'Not allowed'}*/}
                {/*<p>Name : {session?.user?.name}</p>*/}
                {/*<p>email : {session?.user?.email}</p>*/}
                {/*<p>image : {session?.user?.image}</p>*/}
                {/*<p>email verified : {session?.user?.emailVerified}</p>*/}
                {/*<p>Role : {session?.user?.role}</p>*/}
                {/*<button onClick={async () => {*/}
                {/*    const res = await fetch('api/user',*/}
                {/*        {method: "get",*/}
                {/*            credentials: 'include',*/}
                {/*        // body: JSON.stringify({role_id: 4})*/}
                {/*        })*/}
                {/*    const data = await res.json()*/}
                {/*    console.log(data)*/}
                {/*}}>User*/}
                {/*</button>*/}
            </>
        )
    }
    return (
        <>
            Not signed in <br/>
            <button onClick={async () => {
                const res = await fetch('api/user/69220833ff218bf4e8c3b2fc',
                    {method: "PUT",
                        credentials: 'include',
                    body: JSON.stringify({role_id: 3})})
                const data = await res.json()
                console.log(data)
            }}>User
            </button>
            <button onClick={() => signIn()}>Sign in</button>

        </>
    )

}
