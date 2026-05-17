import React, {useState} from 'react';

interface ExternalActiveLayerContextProps {
    isHeaderLayerActive: boolean;
    setHeaderLayer: (value: boolean) => void;
}

const ExternalActiveLayerContext = React.createContext<ExternalActiveLayerContextProps>({
    isHeaderLayerActive: false,
    setHeaderLayer: (value: boolean) => {
        return;
    },
});

interface ActiveLayerContextProviderProps {
    children: React.ReactNode;
}

function ExternalActiveLayerContextProvider({children}: ActiveLayerContextProviderProps) {
    const [isHeaderLayerActive, setActiveLayer] = useState(false);

    const setHeaderLayer = (value: boolean) => {
        setActiveLayer(value);
    };

    return (
        <ExternalActiveLayerContext.Provider
            value={{
                isHeaderLayerActive,
                setHeaderLayer,
            }}>
            {children}
        </ExternalActiveLayerContext.Provider>
    );
}

export {ExternalActiveLayerContextProvider, ExternalActiveLayerContext};
