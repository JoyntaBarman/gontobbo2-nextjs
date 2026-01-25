import {NextRequest, NextResponse} from "next/server";
import {MCQSchema} from "@/schema/mcq.schema";
import {z} from "zod";
import {MCQ, User} from "@/service/db/db.collections";
import {getServerSession, Session} from "next-auth";
// import {authOptions} from "@/app/api/auth/[...nextauth]/route";
import {getUserId} from "@/lib/helper";
import {authOptions} from "@/service/auth/provider.auth";

export const GET = async (req: NextRequest) => {

    try {
        const {searchParams} = new URL(req.url);

        // query params
        const page = parseInt(searchParams.get("page") ?? "0");
        const limit = parseInt(searchParams.get("limit") ?? "10");
        const question = searchParams.get("question") ?? "";
        const subject_topic_id = parseInt(searchParams.get("subject_topic_id") ?? "0");
        const subject_id = parseInt(searchParams.get("subject_id") ?? "0");
        const status = parseInt(searchParams.get("status") ?? "1");
        const writer = searchParams.get("writer") ?? "";
        const verified_by = searchParams.get("verified_by") ?? '';
        const difficulty = parseInt(searchParams.get("difficulty") ?? "1");


        const session: Session | null = await getServerSession(authOptions);

        const pipeline: any[] = [];

        if (question) {
            pipeline.push(
                {
                    $search: {
                        index: "default",
                        text: {
                            query: question,
                            path: "question",
                            fuzzy: {
                                maxEdits: 2,
                                prefixLength: 1,
                                maxExpansions: 50
                            }
                        }
                    }
                }
            )
        }

        if (subject_topic_id) {
            pipeline.push({$match: {subject_topic_id}})
        }

        if (subject_id) {
            pipeline.push({$match: {subject_id}})
        }

        if (status) {
            if (!session || session?.user?.role === "user") {
                pipeline.push({$match: {status: "Published"}})
            } else {
                pipeline.push({$match: {status: ["Draft", "Pending", "Published", "Inactive"][status-1]}})
            }
        }

        if (writer) {
            pipeline.push({$match: {writer}})
        }

        if (verified_by) {
            pipeline.push({$match: {verified_by}})
        }

        if (difficulty) {
            pipeline.push({$match: {difficulty}})
        }

        if (page) {
            pipeline.push({$skip: limit * page});
        }

        if (limit) {
            pipeline.push({$limit: limit});
        }

        const mcqs = await MCQ.aggregate(pipeline).toArray();


        if (!mcqs) {
            return NextResponse.json({
                    status: false,
                    message: "No MCQs found matching your criteria.",
                },
                {
                    status: 404
                })
        }

        const total = await MCQ.countDocuments(pipeline[0]?.$match ?? {});
        return NextResponse.json({
                status: true,
                message: "MCQs retrieved successfully.",
                data: mcqs,
                pagination: {
                    page,
                    limit,
                    total: mcqs.length,
                    totalPages: Math.ceil(total / limit),
                },
            },
            {
                status: 200
            })

    } catch (error: any) {
        return NextResponse.json({
                status: false,
                message: error?.message ?? "Something went wrong.",
            },
            {
                status: 500
            })
    }
}


export const POST = async (req: NextRequest) => {
    try {
        const body = await req.json();
        const session = await getServerSession(authOptions);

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

        const result = MCQSchema.safeParse({...body, writer: session?.user?.id});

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
            writer: session?.user?.id || '',
            created_at: now,
            updated_at: now,
        };

        const insertResult = await MCQ.insertOne(document);

        if (!insertResult) {
            return NextResponse.json({
                    status: false,
                    message: "Error creating MCQ"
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

    } catch (e: any) {
        if (e instanceof z.ZodError) {
            console.error("error", e);
            return NextResponse.json(
                {
                    status: false,
                    // message: e?.message || "Internal Server Error",
                    issue: e?.issues

                },
                {status: 500}
            );
        } else {
            return NextResponse.json(
                {
                    status: false,
                    message: e?.message || "Internal Server Error"
                },
                {status: 500}
            );
        }

    }
};
