// import {NextRequest, NextResponse} from "next/server";
// import {getServerSession, Session} from "next-auth";
// // import {authOptions} from "@/app/api/auth/[...nextauth]/route";
// import {getRoleNameById, isSuperAdmin} from "@/lib/helper";
// import {ObjectId} from "mongodb";
// import {User} from "@/service/db/db.collections";
// import {authOptions} from "@/service/auth/provider.auth";
//
//
// export async function GET(req: NextRequest) {
//     try {
//         const {searchParams} = new URL(req.url);
//
//         // query params
//         const page = Number(searchParams.get("page") || "0");
//         const limit = Number(searchParams.get("limit") || "10");
//         const roleId = searchParams.get("role_id");
//         const userId = searchParams.get("user_id");
//
//         //     user data
//         const session: Session | null = await getServerSession(authOptions);
//
//
//         if (!session) {
//             return NextResponse.json({
//                 status: false,
//                 message: "Unauthorized"
//             });
//         }
//
//         if (!isSuperAdmin(session?.user?.role)) {
//             return NextResponse.json({
//                 status: false,
//                 message: "Unauthorized"
//             })
//         }
//
//         // check user id is valid or not
//         if (userId && !ObjectId.isValid(userId)) {
//             return NextResponse.json({
//                 status: false,
//                 message: "User id is invalid."
//             })
//         }
//
//         // mongo query object
//         const query: any = {};
//
//         // role filter
//         if (roleId) {
//             query.role = getRoleNameById(roleId);
//         }
//
//         // id filter
//         if (userId && ObjectId.isValid(userId)) {
//             query._id = new ObjectId(userId);
//         }
//
//         // pagination
//         const skip = Number(page) * limit;
//
//         // fetch users
//         const users = await User.find(query)
//             .skip(skip)
//             .limit(limit)
//             .sort({createdAt: -1})
//             .toArray(); // <-- REQUIRED
//
//         // total count for pagination meta
//         const total = await User.countDocuments(query);
//
//
//         return NextResponse.json({
//             status: true,
//             data: users,
//             pagination: {
//                 page,
//                 limit,
//                 total,
//                 totalPages: Math.ceil(total / limit),
//             },
//         }, {
//             status: 200,
//             headers: {
//                 "Content-Type": "application/json",
//                 "Cache-Control": "no-store", // prevent caching / polling issues
//             },
//         });
//
//     } catch (error: any) {
//         return NextResponse.json({
//             status: false,
//             message: error?.message ?? "Something went wrong.",
//         }, {status: 500});
//     }
// }
//
// export async function PUT(req: NextRequest, context: { params: Promise<{ id: string }> }) {
//
//     return NextResponse.json(
//         {error: "Role id is required."},
//         {status: 400}
//     );
//
// }

import { NextResponse } from "next/server"

export async function GET() {
    return NextResponse.json({ ok: true })
}
