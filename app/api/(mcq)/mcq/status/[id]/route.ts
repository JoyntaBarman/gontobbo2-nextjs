import {NextRequest, NextResponse} from "next/server";
import {ObjectId} from "mongodb";
import {MCQ} from "@/service/db/db.collections";

export async function PATCH(req: NextRequest, context: { params: Promise<{ id: string }> }) {
    try {
        const {id} = await context?.params;
        const body = await req.json();
        const {status} = body;


        if (!status) {
            return NextResponse.json(
                {status: false, message: "status is required"},
                {status: 400}
            );
        }

        // Convert string IDs to ObjectId
        const isValidId = ObjectId.isValid(id);

        if (!isValidId) {
            return NextResponse.json({
                    status: false,
                    message: "Invalid ID.",
                },
                {status: 400})
        }

        const result = MCQ.updateOne({_id: new ObjectId(id)}, {
            $set: {
                status: ["Draft", "Pending", "Published", "Inactive"][status - 1],
                updated_at: new Date()
            }
        });

        if (!result){
            return NextResponse.json({
                status: false,
                message: "Status updated failed",
            });
        }


        return NextResponse.json({
            status: true,
            message: "Status updated successfully",
        });
    } catch (error: any) {
        return NextResponse.json(
            {
                status: false,
                message: error?.message || "Something went wrong"
            },
            {status: 500}
        );
    }
}
