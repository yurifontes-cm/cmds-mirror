import React, {PropsWithChildren, useContext} from 'react';
import {ActiveLayerContext} from '../../ActiveLayerContext';
import classNames from 'classnames';

interface ActiveLayerManagerProps {
}

const ActiveLayerManager = ({children}: PropsWithChildren<ActiveLayerManagerProps>) => {

    const {isHeaderLayerActive} = useContext(ActiveLayerContext);

    return (
      <div
          className={classNames({
            'cmds-cm-header-layer': true,
            'is-active': isHeaderLayerActive,
            })}>{children}</div>
    );
}

export {ActiveLayerManager};
