import {NextRequest, NextResponse} from "next/server";
import {getServerSession, Session} from "next-auth";
import {authOptions} from "@/app/api/auth/[...nextauth]/route";
import {MCQ} from "@/service/db/db.collections";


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
                pipeline.push({$match: {status: "Published"}})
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
