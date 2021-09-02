import React from 'react';
import {Theme} from './Theme';

interface DarkModeContext {
    theme: Theme;
}

const DarkModeContext = React.createContext<DarkModeContext>({
    theme: Theme.LIGHT,
});

export {DarkModeContext};
