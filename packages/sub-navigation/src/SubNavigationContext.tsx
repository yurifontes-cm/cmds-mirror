import React, {useMemo, useState} from 'react';

type SubNavigationContextState = {
    isMenuOpen: boolean;
    setMenuOpen: (openState: boolean) => void;
};

const defaultSubNavigationContext = {
    isMenuOpen: false,
    setMenuOpen: (openState: boolean) => {},
};

const SubNavigationContext = React.createContext<SubNavigationContextState>(defaultSubNavigationContext);

interface SubNavigationProviderProps {
    children: React.ReactNode | React.ReactNode[];
}

const SubNavigationProvider = ({children}: SubNavigationProviderProps) => {
    const [isMenuOpen, setMenuOpen] = useState(false);

    const subNavigationValue = useMemo(() => {
        return {
            isMenuOpen,
            setMenuOpen: (isOpen: boolean) => {
                setMenuOpen(isOpen);
            },
        };
    }, [isMenuOpen]);

    return <SubNavigationContext.Provider value={subNavigationValue}>{children}</SubNavigationContext.Provider>;
};

export {SubNavigationProvider, SubNavigationContext};
