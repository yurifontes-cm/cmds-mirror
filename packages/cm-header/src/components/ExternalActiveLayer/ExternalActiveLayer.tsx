import React from 'react';
import {ActiveLayerContextProvider} from '../../ActiveLayerContext';
import {ActiveLayerManager} from './ActiveLayerManager';
import './ExternalActiveLayer.scss';

interface ExternalActiveLayerProps {
    children: React.ReactNode;
}

const ExternalActiveLayer = ({children}: ExternalActiveLayerProps) => {

    return (
        <ActiveLayerContextProvider>
            <ActiveLayerManager>
                {children}
            </ActiveLayerManager>
        </ActiveLayerContextProvider>
    );
}

export {ExternalActiveLayer};