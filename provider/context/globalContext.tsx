import {createContext, useContext, useEffect, useState} from "react";
import {ChildContainerProps} from "@/types";
import {GlobalContextProps} from "@/types/global";

export const GlobalContext = createContext({} as GlobalContextProps);

export const useGlobalContext = () => {
    return useContext(GlobalContext);
}

export const GlobalProvider = ({ children }: ChildContainerProps) => {
    const [globalLoadingCount, setGlobalLoadingCount] = useState<number>(0);
    const [globalLoading, setGlobalLoading] = useState<boolean>(true);
    const [globalConfig, setGlobalConfig] = useState<any>(null);
    const [mcqConfig, setMcqConfig] = useState<any>(null);
    // const value

    const fetchGlobalConfig = async () => {
        try {
            startGlobalLoading()
            const response = await fetch('/api/config', {
                method: 'GET'
            });

            const resData = await response.json();
            if(resData.status){
                setGlobalConfig(resData?.data?.global_config);
                setMcqConfig(resData?.data?.mcq_config);
            }
        } catch (e: any) {
            console.log(e.message);
        } finally {
            endGlobalLoading();
        }

    }

    useEffect(() => {
        fetchGlobalConfig().then()
    }, []);

    const startGlobalLoading = () => {
        setGlobalLoading(true);
        setGlobalLoadingCount(prevCount => prevCount + 1);
    };

    const endGlobalLoading = () => {
        setGlobalLoadingCount(prevCount => Math.min(prevCount - 1, 0));
        if (globalLoadingCount === 0) {
            setGlobalLoading(false);
        }
    }

    const value : GlobalContextProps  = {
        globalLoading,
        setGlobalLoading,
        startGlobalLoading,
        endGlobalLoading,
        globalConfig,
        mcqConfig
    }

    if (globalLoading) {
        return (
            <div className="w-full h-screen flex justify-content-center align-items-center">
                <p>Loading...</p>
            </div>

        )
    }

    return (
        <GlobalContext.Provider value={value}>
            {children}
        </GlobalContext.Provider>
    )
}