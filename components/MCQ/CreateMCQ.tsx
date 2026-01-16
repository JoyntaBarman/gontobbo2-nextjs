'use client'

import React, {useRef, useState} from 'react';
import {Mcq} from "@/types/mcq";
import {Button} from "primereact/button";
import {InputTextarea} from "primereact/inputtextarea";
import {SelectButton, SelectButtonChangeEvent} from "primereact/selectbutton";
import {InputText} from "primereact/inputtext";
// import {showToast} from "@/lib/helper";
import {InputNumber} from "primereact/inputnumber";
import {useGlobalContext} from "@/provider/context/globalContext";
import {DropdownType} from "@/types/global";
import {Dropdown} from "primereact/dropdown";
import {Chips, ChipsChangeEvent} from "primereact/chips";
import {Toast} from "primereact/toast";
import {alphabets, showToasttt} from "@/lib/helper";


const initialMcqState = {
    question: "",
    options: ["", "", "", ""],
    correct_answer: 0,
    subject: null,
    subject_topic: null,
    difficulty: 1,
    mark: 1,
    negative_mark: 0,
    explanation: "",
    tags: [],
    is_multiple_correct: false,
    status: "Draft",
    type: "MCQ",
    source: '',
};

interface JustifyOption {
    icon: string;
    value: string;
}

const CreateMCQ = () => {
    const toast = useRef<Toast>(null);
    const [formData, setFormData] = useState<Mcq>(initialMcqState);
    // const mcqTypes: string[] = ['MCQ', 'True/False', 'Multi Select'];
    // const deficultyLabels =  ['Easy', 'Medium', 'Hard'];
    // const [selectedMcqType, setSelectedMcqType] = useState<string>(mcqTypes[0]);
    // const [selectedDifficultyLabel, setSelectedDifficultyLabel] = useState<string>(deficultyLabels[0]);
    const [selectedCorrectAnswer, setSelectedCorrectAnswer] = useState<string>("A");
    const [submitLoading, setSubmitLoading] = useState<boolean>(false);

    // context
    const {globalConfig, mcqConfig} = useGlobalContext();

    const mcqTypes: string[] = mcqConfig?.mcq_types?.map((type: DropdownType) => type?.name);
    const deficultyLabels =  globalConfig?.difficulty_labels?.map((label: DropdownType) => label?.name) ;
    const [selectedMcqType, setSelectedMcqType] = useState<string>(mcqTypes[0]);
    const [selectedDifficultyLabel, setSelectedDifficultyLabel] = useState<string>(deficultyLabels[0]);

    const handleChange = (key: string, value: any) => {
        setFormData({...formData, [key]: value});
    }

    const handleOptionChange = (index: number, value: string) => {
        const updatedOptions = [...formData.options];
        updatedOptions[index] = value;
        setFormData(prev => ({
            ...prev,
            options: updatedOptions
        }));
    };

    const handleSubmit = async () => {
        try {

            const payload = {
                question : formData?.question,
                options: formData?.options,
                correct_answer: ['A', 'B', 'C', 'D']?.indexOf(selectedCorrectAnswer) + 1,
                subject_id: formData?.subject ? formData?.subject?.id : null,
                subject_topic_id: formData?.subject_topic ? formData?.subject_topic?.id : null,
                difficulty: deficultyLabels.indexOf(selectedDifficultyLabel) + 1,
                explanation: formData?.explanation,
                tags: formData?.tags,
                mark: 1,
                negative_mark: 0,
                is_multiple_correct: false,
                type: selectedMcqType,
                source: formData?.source || null
            }

            if (!payload?.question?.trim()) {
                // showToast(toast, false, "Question is required")
                toast.current?.show({severity: 'error', summary: 'Error', detail: 'Question is required'});
                return;
            }

            if(!payload?.options?.every(opt => opt?.trim())){
                // showToast(toast, false, "All option is required")
                toast.current?.show({severity: 'error', summary: 'Error', detail: 'All option is required'});
                return;
            }

            if (!payload?.correct_answer) {
                // showToast(toast, false, "Correct answer is required");
                toast.current?.show({severity: 'error', summary: 'Error', detail: 'Correct answer is required'});
                return;
            }

            if (!payload?.subject_id) {
                // showToast(toast, false, "Subject is required");
                toast.current?.show({severity: 'error', summary: 'Error', detail: 'Subject is required'});
                return;
            }

            if (!payload?.subject_topic_id) {
                // showToast(toast, false, "Subject topic is required");
                toast.current?.show({severity: 'error', summary: 'Error', detail: 'Subject topic is required'});
                return;
            }

            if(!payload?.difficulty){
                // showToast(toast, false, "Difficulty label is required")
                toast.current?.show({severity: 'error', summary: 'Error', detail: 'Difficulty label is required'});
                return;
            }

            if(!payload?.type) {
                // showToast(toast, false, "MCQ type is required");
                toast.current?.show({severity: 'error', summary: 'Error', detail: 'MCQ type is required'});
                return;
            }

            setSubmitLoading(true);
            const response = await fetch('/api/mcq', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });
            const data = await response.json();
            if (response.status === 201) {
                toast.current?.show({severity: 'success', summary: 'Success', detail: data?.message});
                setFormData(initialMcqState);
                // showToast(toast, true, data?.message);
            } else {
                toast.current?.show({severity: 'error', summary: 'Error', detail: data?.message});
                // showToasttt(toast, false, data?.message);
            }
        } catch (e) {
            console.log(e);
        } finally {
            setSubmitLoading(false);
        }
    }

    console.log("payload: ", formData)


    return (
        <div
            className="p-4 max-w-3xl mx-auto space-y-4"
        >
            <Toast ref={toast} />
            <h2 className="text-2xl text-primary font-semibold">Create MCQ</h2>
            <hr/>
            {/* Question */}
            <div>
                <label className="font-bold text-lg block mb-1">Question</label>
                <InputTextarea
                    className="w-full border p-2 rounded"
                    value={formData.question}
                    onChange={e => handleChange("question", e.target.value)}
                />
            </div>

            {/* Options */}
            <div className={'mt-3'}>
                <div className={'flex align-items-center justify-item-between gap-2'}>
                    <label className="font-bold text-lg block mb-2">Options</label>
                </div>
                {formData.options.map((opt, i) => (
                    <div key={i} className="flex align-items-center gap-2 mb-2">
                        <span className="block mb-0">{["A", "B", "C", "D"][i]}</span>
                        <InputText
                            className="flex-1 border p-2 rounded"
                            placeholder={`Option ${i + 1}`}
                            value={opt}
                            onChange={e => handleOptionChange(i, e.target.value)}
                        />
                    </div>
                ))}
            </div>

            {/*Correct answer*/}
            <div className={'mt-3'}>
                <label className="font-bold text-lg block mb-1">Correct Answer</label>
                <div className="flex justify-content-start">
                    <SelectButton value={selectedCorrectAnswer}
                                  onChange={(e: SelectButtonChangeEvent) => setSelectedCorrectAnswer(e?.value)}
                                  options={['A', 'B', 'C', 'D']} />
                </div>
            </div>

            {/*Subject*/}
            <div className={'mt-3'}>
                <label className="font-bold text-lg block mb-1">Subject</label>
                <Dropdown placeholder={'Select Subject'}
                          value={formData?.subject}
                          options={globalConfig?.subjects}
                          onChange={(e) => handleChange("subject", e.value)}
                          optionLabel={'name'} />
            </div>

            {/*Topic*/}
            <div className={'mt-3'}>
                <label className="font-bold text-lg block mb-1">Subject</label>
                <Dropdown placeholder={'Select Subject topic'}
                          value={formData?.subject_topic}
                          options={globalConfig?.topics}
                          onChange={(e) => handleChange("subject_topic", e.value)}
                          optionLabel={'name'} />
            </div>

            {/* Difficulty */}
            <div className={'mt-3'}>
                <label className="font-bold text-lg block mb-1">Difficulty label</label>
                <div className="flex justify-content-start">
                    <SelectButton value={selectedDifficultyLabel} onChange={(e: SelectButtonChangeEvent) => setSelectedDifficultyLabel(e.value)} options={deficultyLabels} />
                </div>
            </div>

            {/* Marks */}
            <div className="mt-3 grid grid-cols-2 gap-4">
                <div>
                    <label className={'font-bold text-lg'}>Mark</label>
                    <InputNumber
                        type="number"
                        className="border p-2 rounded w-full"
                        value={Number(formData.mark)}
                        min={1}
                        onChange={e => handleChange("mark", Number(e?.value))}
                    />
                </div>

                <div>
                    <label className={'font-bold text-lg'}>Negative Mark</label>
                    <InputNumber
                        type="number"
                        min={0}
                        className="border p-2 rounded w-full"
                        value={Number(formData.negative_mark)}
                        onChange={e => handleChange("negative_mark", Number(e?.value))}
                    />
                </div>
            </div>

            {/* Explanation */}
            <div className={'mt-3'}>
                <label className="font-bold text-lg block mb-1">Explanation</label>
                <InputTextarea
                    className="w-full border p-2 rounded"
                    value={formData.explanation}
                    rows={5}
                    onChange={e => handleChange("explanation", e.target.value)}
                />
            </div>

            <div className={'mt-3'}>
                <label className="font-bold text-lg block mb-1">Type</label>
                <div className="flex justify-content-start">
                    <SelectButton value={selectedMcqType} onChange={(e: SelectButtonChangeEvent) => setSelectedMcqType(e.value)} options={mcqTypes} />
                </div>
            </div>

            {/*Tags*/}
            <div className={'mt-3'}>
                <label className="font-bold text-lg block mb-1">Tags</label>
                    <Chips
                        className={'w-full'}
                        value={formData?.tags}
                           onChange={(e: ChipsChangeEvent) => {
                               if (e.value) {
                                   handleChange("tags", e.value)
                               }
                           }} />
            </div>

            {/*Source*/}
            <div className={'mt-3'}>
                <label className="font-bold text-lg block mb-1">Source</label>
                <InputTextarea
                    className={'w-full border p-2 rounded'}
                    placeholder={"Source"}
                    value={formData?.source}
                    onChange={e => handleChange("source", e.target.value)}
                />
            </div>

            {/* Status */}
            {/*<div>*/}
            {/*    <label>Status</label>*/}
            {/*    <select*/}
            {/*        className="border p-2 rounded w-full"*/}
            {/*        value={formData.status}*/}
            {/*        onChange={e => handleChange("status", e.target.value)}*/}
            {/*    >*/}
            {/*        <option value="Draft">Draft</option>*/}
            {/*        <option value="Published">Published</option>*/}
            {/*    </select>*/}
            {/*</div>*/}


            <div className={'flex justify-content-end w-full'}>
                <Button
                    className="mt-4 bg-primary px-4 py-2 rounded"
                    label="Save MCQ"
                    onClick={() => {
                        handleSubmit().then()
                    }}
                    loading={submitLoading}
                />
            </div>
        </div>
    );
};

export default CreateMCQ;

