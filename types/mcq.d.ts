import {DropdownType} from "@/types/global";

export type Mcq = {
    question: string;
        options: string[],
        correct_answer: number,
        subject: DropdownType | null,
        subject_topic: DropdownType | null,
        difficulty: number,
        mark: number,
        negative_mark: number,
        explanation: string,
        tags: string[],
        is_multiple_correct: boolean,
        status: string,
        type: string,
        source: string,

}