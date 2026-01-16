'use client'

import React, {useRef, useState} from 'react';
import {useFetch} from "@/hook/useFetch";
import {DataTable} from "primereact/datatable";
import {Column} from "primereact/column";
import {Button} from "primereact/button";
import {Toast} from "primereact/toast";
import {Dialog} from "primereact/dialog";
import {DropdownType} from "@/types/global";
import {Dropdown, DropdownChangeEvent} from "primereact/dropdown";
import {useGlobalContext} from "@/provider/context/globalContext";

const Approve = () => {
    const toast = useRef<Toast>(null);
    const [visibleStatusDialog, setVisibleStatusDialog] = useState<boolean>(false);
    const [selectedStatus, setSelectedStatus] = useState<DropdownType | null>(null);
    const { globalConfig } = useGlobalContext();
    const {data, loading} = useFetch('/api/mcq');

    const handleUpdateStatus = async (id: string) => {

    }

    // if (loading) {
    //     return (
    //         <div>Loading...</div>
    //     )
    // };

    return (
        <div className={'card'}>
            <DataTable value={data}
                       loading={loading}
                       dataKey={'_id'}
                       tableStyle={{ minWidth: '50rem' }}>
                <Column field="question" header="Question"></Column>
                <Column field="writer" header="Writer"></Column>
                <Column field="subject_topic_id" header="Topic"></Column>
                <Column field="subject_id" header="Subject"></Column>
                <Column field="verified_by" header="Verified By"></Column>
                <Column field="difficulty" header="Difficulty"></Column>
                <Column field="status" header="Status"></Column>
                <Column field="source" header="Source"></Column>
                <Column header={"Action"} body={(data) => {
                    return (
                        <Button onClick={() => {
                            setVisibleStatusDialog(true);
                        }}>Approve </Button>
                    )
                }}/>
            </DataTable>

            <Dialog header="Update status" visible={visibleStatusDialog} className={'w-4'} onHide={() => {if (!visibleStatusDialog) return; setVisibleStatusDialog(false); }}>
                <p className="m-0">
                    Status
                </p>

                <Dropdown value={selectedStatus} onChange={(e: DropdownChangeEvent) => setSelectedStatus(e.value)} options={globalConfig?.status} optionLabel="name"
                          placeholder="Select a City" className="w-full md:w-14rem" />

                <div className={'flex justify-content-end mt-3'}>
                    <Button label="Update" onClick={() => {setVisibleStatusDialog(false)}}/>
                </div>
            </Dialog>
        </div>
    );
};

export default Approve;