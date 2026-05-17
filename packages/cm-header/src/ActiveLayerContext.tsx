import React, {useState, Context} from 'react';

interface ActiveLayerContextProps {
    isHeaderLayerActive: boolean;
    setHeaderLayer: (value: boolean) => void;
}

const ActiveLayerContext = React.createContext<ActiveLayerContextProps>({
    isHeaderLayerActive: false,
    setHeaderLayer: (value: boolean) => {},
});

interface ActiveLayerContextProviderProps {
    children: React.ReactNode;
}

function ActiveLayerContextProvider({children}: ActiveLayerContextProviderProps) {
    const [isHeaderLayerActive, setActiveLayer] = useState(false);

    const setHeaderLayer = (value: boolean) => {
        setActiveLayer(value);
    };

    return (
        <ActiveLayerContext.Provider
            value={{
                isHeaderLayerActive,
                setHeaderLayer,
            }}>
            {children}
        </ActiveLayerContext.Provider>
    );
}

export {ActiveLayerContextProvider, ActiveLayerContext};
