import React from 'react';
import './Divider.scss';
export interface DividerProps {
    /**
     * Specifies amount of spacing above and below the Divider.
     */
    spacing: 'tiny' | 'small' | 'base' | 'medium' | 'large' | 'x-large' | 'xx-large' | 'none';
}
declare const Divider: ({ spacing }: DividerProps) => React.JSX.Element;
export { Divider };
