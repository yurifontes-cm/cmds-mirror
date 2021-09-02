import React, {useEffect, useState} from 'react';
import {DarkModeContext} from './darkModeContext';
import {Theme} from './Theme';

interface DarkModeProps {
    children: React.ReactNode;
}

interface DarkModeState {
    theme: Theme;
}

const FEATURE_FOR_DARK_MODE = 580;
const FEATURES_API_VERSION_HEADER = 'application/vnd.cm-api.v1+json';

const getFeaturesQueryString = (featureIds: number[]) => {
    return featureIds.reduce((prev, curr) => `${prev}id=${curr}`, '?');
};

const isFeatureFlagEnabled = async (): Promise<boolean> => {
    const featuresUrl = `/cm-api/accounts/current/features${getFeaturesQueryString([FEATURE_FOR_DARK_MODE])}`;

    try {
        const response = await fetch(featuresUrl, {
            headers: {
                Accept: FEATURES_API_VERSION_HEADER,
            },
            method: 'GET',
            credentials: 'include',
        });

        if (!response.ok) {
            return false;
        }

        const {data}: {data: {[key: number]: boolean}} = await response.json();

        return data[FEATURE_FOR_DARK_MODE];
    } catch {
        return false;
    }
};

const DarkModeProvider = ({children}: DarkModeProps) => {
    const [darkModeContext, setDarkModeContext] = useState<DarkModeState>({
        theme: Theme.LIGHT,
    });

    useEffect(() => {
        const loadFeatureFlagState = async () => {
            const isFFEnabled = await isFeatureFlagEnabled();

            setDarkModeContext(() => {
                return {
                    theme: isFFEnabled ? Theme.DARK : Theme.LIGHT,
                };
            });
        };

        loadFeatureFlagState();
    }, []);

    return <DarkModeContext.Provider value={darkModeContext}>{children}</DarkModeContext.Provider>;
};

export {DarkModeProvider};
