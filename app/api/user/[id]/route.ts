import {NextRequest, NextResponse} from "next/server";
import {ObjectId} from "mongodb";
import {getRoleNameById, isSuperAdmin} from "@/lib/helper";
import {User} from "@/service/db/db.collections";
import {getServerSession} from "next-auth";
// import {authOptions} from "@/app/api/auth/[...nextauth]/route";
import {Session} from 'next-auth'
import {authOptions} from "@/service/auth/provider.auth";



export async function PUT(req: NextRequest,  context: { params: Promise<{ id: string }> }) {
    try {

        const body = await req.json();
        const {role_id} = body; // example: { "role": "admin" }
        const {id} = await context?.params;

        const session: Session | null = await getServerSession(authOptions);


        if (!session) {
            return NextResponse.json({
                status: false,
                message: "Unauthorized"
            });
        }

        if(!isSuperAdmin(session?.user?.role)){
            return NextResponse.json({
                status: false,
                message: "Unauthorized"
            })
        }

        const isValidId = ObjectId.isValid(id);

        if (!isValidId) {
            return NextResponse.json({
                    status: false,
                    message: "Invalid user ID.",
                },
                {status: 400})
        }

        if (!role_id) {
            return NextResponse.json(
                {status: false, message: "Role id is required."},
                {status: 400}
            );
        }

        const result = await User.findOneAndUpdate(
            {_id: new ObjectId(id)}, // if your _id is ObjectId use: new ObjectId(id)
            {$set: {role: getRoleNameById(role_id)}}
        );

        if (!result) {
            return NextResponse?.json({
                    status: false,
                    message: "User not found."
                },
                {status: 400})
        }
        return NextResponse.json({status: true, message: "User role updated successfully."}, {status: 200})
    } catch (e) {
        console.error("Error updating user role:", e);
        return NextResponse?.json({
                status: false,
                message: "Error updating user role."
            },
            {status: 500})
    }
}