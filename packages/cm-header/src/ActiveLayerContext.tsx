import React, {useState, Context} from 'react';

interface ActiveLayerContextProps {
    isHeaderLayerActive: boolean;
    setHeaderLayerActive: () => void;
    setHeaderLayerInactive: () => void;
    toggleHeaderLayer: () => void,

}

const ActiveLayerContext = React.createContext<ActiveLayerContextProps>({
    isHeaderLayerActive: false,
    setHeaderLayerActive: () => {},
    setHeaderLayerInactive: () => {},
    toggleHeaderLayer: () => {},
});

interface ActiveLayerContextProviderProps {
    children: React.ReactNode;
}

const ActiveLayerContextProvider = ({children}: ActiveLayerContextProviderProps) => {
    const [isHeaderLayerActive, setActiveLayer] = useState(false);

    const setHeaderLayerActive = () => {
        setActiveLayer(true);
    };

    const setHeaderLayerInactive = () => {
        setActiveLayer(false);
    }

    const toggleHeaderLayer = () => {
        setActiveLayer(!isHeaderLayerActive);
    }

    return (
        <ActiveLayerContext.Provider
            value={{
            isHeaderLayerActive,
            setHeaderLayerActive,
            setHeaderLayerInactive,
            toggleHeaderLayer,
        }}>
            {children}
        </ActiveLayerContext.Provider>
    )
}

export {ActiveLayerContextProvider, ActiveLayerContext};