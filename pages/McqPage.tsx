'use client'

import React, {useState} from 'react';
import {useFetch} from "@/hook/useFetch";
import McqCard from "@/components/MCQ/McqCard";
import {Paginator, PaginatorPageChangeEvent} from "primereact/paginator";

const McqPage = () => {
    const [first, setFirst] = useState<number>(0);
    const [rows, setRows] = useState<number>(20);
    const {data: mcqs, loading, totalData} = useFetch(`/api/mcq/public?page=${first}&limit=${rows}`, [first])

    const onPageChange = (event: PaginatorPageChangeEvent) => {
        setFirst(event.first);
        setRows(event.rows);
    };


    if (loading) {
        return (
            <div className="w-full mt-10 h-screen flex justify-content-center align-items-center">
                <p>Loading...</p>
            </div>
        )

    }

    return (
        <div>
            <div className={'lg:grid'}>
                {
                    mcqs?.map((mcq: any, index: number) => <McqCard key={index} mcq={mcq}/>)
                }
            </div>
            {
                totalData > rows && <Paginator className={'bg-transparent border-none'} first={first} rows={rows} totalRecords={120} onPageChange={onPageChange} />
            }
        </div>

    );
};

export default McqPage;