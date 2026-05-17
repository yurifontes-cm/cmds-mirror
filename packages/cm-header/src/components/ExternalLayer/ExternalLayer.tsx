import React, {useContext} from 'react';
import {ExternalActiveLayerContext} from '../../ExternalActiveLayerContext';
import classNames from 'classnames';
import './ExternalLayer.scss';

interface ExternalLayerProps {
    children: React.ReactNode;
}
const ExternalLayer = ({children}: ExternalLayerProps) => {
    const {isHeaderLayerActive} = useContext(ExternalActiveLayerContext);

    return (
        <div
            className={classNames({
                'cmds-header-external-layer': true,
                'is-active': isHeaderLayerActive,
            })}>
            {children}
        </div>
    );
};

export {ExternalLayer};
