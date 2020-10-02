import React, {useEffect, useState} from 'react';
import {Spacing} from '@cmds/spacing';
import {ComponentPanel} from '../../components/ComponentPanel';

interface InteractionPanelProps {
    children: React.ReactNode;
}

const InteractionPanel = ({children}: InteractionPanelProps) => {
    return (
        <ComponentPanel>
            <div className="cmds-docs-typography cmds-docs-styled-links">{children}</div>
        </ComponentPanel>
    );
};

export {InteractionPanel};
