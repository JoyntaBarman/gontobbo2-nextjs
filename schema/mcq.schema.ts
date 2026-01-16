import {z} from "zod";

export const MCQSchema = z.object({
    question: z
        .string("Question must be a string")
        .trim()
        .min(5, "Question must be at least 5 characters")
        .max(1000, "Question must not exceed 1000 characters"),
    options: z
        .tuple([
            z.string("options must be a string").trim().min(1, "Option 1 is required"),
            z.string("options must be a string").trim().min(1, "Option 2 is required"),
            z.string("options must be a string").trim().min(1, "Option 3 is required").optional(),
            z.string("options must be a string").trim().min(1, "Option 4 is required").optional(),
        ])
        .refine(
            (opts) => opts.filter(Boolean).length >= 2,
            "At least 2 options are required"
        ),
    writer: z.string("Writer must be a string.").length(24, "Writer id must be 24 characters long."),
    // created_at: z.iso.datetime({offset: true}),
    // updated_at: z.iso.datetime({offset: true}),
    correct_answer: z.number("Correct answer must be a number.").int().min(0).max(3),
    // subject_topic: z.string().trim().min(1),
    subject_topic_id: z.number("Subject must be a required.").int().positive(),
    // subject: z.string().trim().min(1, "Subject is required"),
    subject_id: z.number("Subject must be a required.").int().positive(),
    verified_by: z.string("verified by is required.")
        .length(24, "Writer id must be 24 characters long.")
        .nullable()
        .default(null),
    difficulty: z.number().int().min(1).max(3).default(1),
    explanation: z
        .string("Explanation must be a string.")
        .trim()
        .max(2000, "Explanation must not exceed 2000 characters")
        .nullable()
        .default(null),
    tags: z.array(z.string("Tag must be a string.").trim().min(1)).default([]),
    status: z
        .enum(["Draft", "Pending", "Published", "Inactive"])
        .default("Draft"),
    mark: z.number("Mark must be number").positive().default(1),
    negative_mark: z.number("Negative mark must be number").min(0).default(0),
    is_multiple_correct: z.boolean().default(false),

    type: z.enum(["MCQ", "True/False", "Multi Select"]).default("MCQ"),
    source: z
        .string("Source must be string")
        .max(500, "Source URL must not exceed 500 characters")
        .refine((val) => {
            try {
                new URL(val);
                return true;
            } catch {
                return false;
            }
        }, "Source must be a valid URL")
        .nullable()
        .default(null),
})