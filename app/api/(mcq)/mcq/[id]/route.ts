import {NextRequest, NextResponse} from "next/server";
import {getServerSession, Session} from "next-auth";
// import {authOptions} from "@/app/api/auth/[...nextauth]/route";
import {MCQSchema} from "@/schema/mcq.schema";
import {MCQ} from "@/service/db/db.collections";
import {ObjectId} from "mongodb";
import {getUserId, isSuperAdmin} from "@/lib/helper";
import {authOptions} from "@/service/auth/provider.auth";

export async function PUT(req: NextRequest,   context: { params: Promise<{ id: string }> }) {
    try {

        const body = await req.json();
        const {id} = await context?.params;

        const session: Session | null = await getServerSession(authOptions);

        if (!session) {
            return NextResponse.json({
                status: false,
                message: "Unauthorized"
            });
        }

        if (["user"]?.includes(session?.user?.role)) {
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

        const result = MCQSchema.safeParse(body);

        if (!result.success) {
            return NextResponse.json(
                {
                    status: false,
                    message: "Validation failed",
                    errors: result.error.issues.map(issue => issue.message) // 👈 frontend-friendly
                },
                {status: 400}
            );
        }

        const now = new Date();

        const document = {
            ...result.data,
            writer: getUserId(session),
            created_at: now,
            updated_at: now,
        };

        const insertResult = await MCQ.findOneAndUpdate(
            {_id: new ObjectId(id)},
            {$set: document},
            {upsert: true});

        if (!insertResult) {
            return NextResponse.json({
                    status: false,
                    message: "User not found."
                },
                {
                    status: 404
                })
        }


        return NextResponse.json(
            {
                status: true,
                message: "MCQ created successfully",
            },
            {status: 201}
        );

    } catch (e) {

    }
}

export async function DELETE(req: NextRequest, context: { params: Promise<{ id: string }> }) {
    try {
        const {id} = await context?.params;

        const session: Session | null = await getServerSession(authOptions);


        if (!session) {
            return NextResponse.json({
                status: false,
                message: "Unauthorized"
            });
        }

        if (!isSuperAdmin(session?.user?.role)) {
            return NextResponse.json({
                status: false,
                message: "Unauthorized"
            })
        }

        // check mcq id is valid or not
        if (id && !ObjectId.isValid(id)) {
            return NextResponse.json({
                status: false,
                message: "MCQ id is invalid."
            })
        }

        const deleteMcq = await MCQ.deleteOne({_id: new ObjectId(id)});

        if (!deleteMcq) {
            return NextResponse.json({
                    status: false,
                    message: "MCQ not found."
                },
                {
                    status: 404
                })
        }

        return NextResponse.json({
                status: true,
                message: "MCQ deleted successfully."
            },
            {
                status: 200
            })

    } catch (e) {

    }
}