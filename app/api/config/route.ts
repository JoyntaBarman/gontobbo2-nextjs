import {NextResponse} from "next/server";
import {Configuration} from "@/service/db/db.collections";
import {ObjectId} from "mongodb";

export async function GET(req: Request) {
    try {
        // const body = await req.json();

        //     user data
        // const session: Session | null = await getServerSession(authOptions);
        //
        // if (!session || !isSuperAdmin(session?.user?.role)) {
        //     return NextResponse.json({
        //         status: false,
        //         message: "Unauthorized"
        //     });
        // }

        const config = await Configuration.findOne({_id: new ObjectId("69345bfa8d6d1437d6100960")});

        if (!config) {
            return NextResponse.json({
                status: false,
                message: "Global config not found."
            }, {
                status: 404
            })
        }

        return NextResponse.json({
                status: true,
                data: config,
                message: "Global config retrieved successfully."
            },
            {
                status: 200
            })


    } catch (error: any) {
        return NextResponse.json({
            status: false,
            message: error?.message ?? "Something went wrong.",
        }, {status: 500});
    }
}