import React, {useEffect, useState} from 'react';
import {DarkModeContext} from './darkModeContext';
import {Theme} from './Theme';

interface DarkModeProps {
    clientId: string;
    children: React.ReactNode;
}

interface DarkModeState {
    theme: Theme;
}

const DarkModeProvider = ({clientId, children}: DarkModeProps) => {
    const [darkModeContext, setDarkModeContext] = useState<DarkModeState>({
        theme: Theme.LIGHT,
    });

    const fetchFeaturesPromise = (): Promise<boolean> => {
        return Promise.resolve(true); // dummy for now, normally we'd hit the cm-api endpoint
    };

    useEffect(() => {
        const loadFeatureFlagState = () => {
            fetchFeaturesPromise().then((isFeatureEnabled: boolean) => {
                setDarkModeContext(() => {
                    return {
                        theme: Theme.DARK,
                    };
                });
            });
        };

        loadFeatureFlagState();
    }, []);

    return <DarkModeContext.Provider value={darkModeContext}>{children}</DarkModeContext.Provider>;
};

export {DarkModeProvider};
