import {NextRequest, NextResponse} from "next/server";
import {getServerSession} from "next-auth";
// import {authOptions} from "@/app/api/auth/[...nextauth]/route";
import {Exam, MCQ} from "@/service/db/db.collections";
import {authOptions} from "@/service/auth/provider.auth";

export const GET = async (req: NextRequest) => {
    try {
        const body = await req.json();
        const subject_id = Number(body?.subject_id || 0);
        const topic_id = Number(body?.topic_id || 0);
        const difficulty_level = Number(body?.difficulty_level || 1);
        const exam_duration = Number(body?.time || 60);
        const total_mcq = Number(body?.total_mcq || 60);
        const passing_marks = Number(body?.passing_marks || 20);
        const negative_marks = Number(body?.negative_marks || 0);

        let matchObj: any = {
            status: "Published"
        };

        if (subject_id) {
            matchObj = {...matchObj, subject_id};
        }

        if (topic_id) {
            matchObj = {...matchObj, "subject_topic_id": topic_id};
        }

        if (difficulty_level) {
            matchObj = {...matchObj, difficulty: difficulty_level};
        }


        const session = await getServerSession(authOptions);
        if (!session) {
            return NextResponse.json({
                status: false,
                message: "Unauthorized"
            });
        }

        const mcqQuestions = await MCQ.aggregate([{
            $match: matchObj,
            $sample: {size: total_mcq}
        }]).toArray();

        const mcqIds = mcqQuestions.map(q => q._id);
        const examResult = await Exam.insertOne({ids: mcqIds, user_id: session.user.id, duration: exam_duration, passing_marks, negative_marks});

        if (!mcqQuestions) {
            return NextResponse.json({
                status: false,
                message: "No MCQs found matching your criteria."
            }, {
                status: 404
            })
        }

        return NextResponse.json(
            {
                status: true,
                message: "MCQs retrieved successfully.",
                data: {
                    ...mcqQuestions,
                    config: {
                        exam_duration,
                        passing_marks,
                        negative_marks
                    }
                }
            },
            {
                status: 200
            }
        )

    } catch (e: any) {
        console.log('error: ', e)
        return NextResponse.json({
            status: false,
            message: e?.message ?? "Something went wrong.",
        },
            {
                status: 500
            })
    }
}
