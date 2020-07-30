import React from 'react';
import {Spacing} from '@cmds/spacing';
import {ComponentPanel} from '../../components/ComponentPanel';

interface ExamplesPanelProps {
    exampleSlot: React.ReactNode;
}

const ExamplesPanel = ({exampleSlot}: ExamplesPanelProps) => {
    return (
        <ComponentPanel>
            
            {exampleSlot}

        </ComponentPanel>
    );
}

export {ExamplesPanel};