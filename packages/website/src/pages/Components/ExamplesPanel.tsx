import React, {useEffect, useState} from 'react';
import {ComponentPanel} from '../../components/ComponentPanel';

interface ExamplesPanelProps {
    exampleSlot: React.ReactNode;
}

const ExamplesPanel = ({exampleSlot}: ExamplesPanelProps) => {
    return <ComponentPanel>{exampleSlot}</ComponentPanel>;
};

export {ExamplesPanel};
