import {Dispatch} from "react";

export type GlobalContextProps = {
    globalLoading: boolean;
    setGlobalLoading: Dispach<SetStateAction<boolean>>;
    startGlobalLoading: () => void;
    endGlobalLoading : () => void,
    globalConfig: any,
    mcqConfig: any,
};

export type DropdownType = {
    id: number;
    name: string;
};