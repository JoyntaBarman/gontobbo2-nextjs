import { useState } from "react";

type MCQ = {
    _id: string;
    question: string;
    options: string[];
    correct_answer: number | number[];
    is_multiple_correct: boolean;
    mark: number;
    negative_mark: number;
};

type Props = {
    mcq: MCQ;
};

export default function MCQCard({ mcq }: Props) {
    const [selected, setSelected] = useState<number | number[]>(
        mcq.is_multiple_correct ? [] : -1
    );


    const handleSelect = (optionIndex: number) => {
        let value: number | number[];

        if(selected === -1){
            value = optionIndex;
            setSelected(value);
        }
        // else if (mcq.is_multiple_correct) {
        //     const arr = selected as number[];
        //     value = arr.includes(optionIndex)
        //         ? arr.filter(i => i !== optionIndex)
        //         : [...arr, optionIndex];
        // } else {
        //     value = optionIndex;
        // }


        // onAnswerChange?.(mcq._id, value);
    };

    return (
        <div className="col-12 lg:col-6 bg-gray-800 border-round-lg p-3 mb-4">
            {/* Question */}
            <div className="mb-3">
        <span className="font-semibold mr-2">
          Q.
        </span>
                <span className="font-medium">{mcq.question}</span>
            </div>

            {/* Options */}
            <div className="flex flex-column gap-2">
                {mcq.options.map((option, i) => {
                    const isChecked = mcq.is_multiple_correct
                        ? (selected as number[]).includes(i)
                        : selected === i;

                    return (
                        <label
                            key={i}
                            className={`flex align-items-center gap-2 p-2 border-round cursor-pointer
                ${isChecked ? selected === mcq?.correct_answer ? "bg-gray-900 text-primary border-primary": "bg-gray-900 text-red-500 border-primary" : i === mcq?.correct_answer && selected != -1? "text-primary" : "border-1 border-gray-800"}
              `}
                        >
                            <input
                                type={mcq.is_multiple_correct ? "checkbox" : "radio"}
                                checked={isChecked}
                                onChange={() => handleSelect(i)}
                                className="cursor-pointer"
                            />
                            <span>{option}</span>
                        </label>
                    );
                })}
            </div>

        </div>
    );
}
