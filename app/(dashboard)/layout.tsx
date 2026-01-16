import {LayoutProvider} from "@/layout/context/layoutcontext";
import Layout from "@/layout/layout";

type Props = {
    children: React.ReactNode;
}

export default function DashboardLayout({children}:Props){
    return (

            <Layout>
                {children}
            </Layout>

    );
}
