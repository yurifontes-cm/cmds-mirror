import React from 'react';
import classNames from 'classnames';
import {Box} from '@cmds/box';

const ElevationCategory = ({categoryName, children}) => {
    return (
        <div
            className={classNames({
            'cmds-docs-elevation-category': true,
        })}>
        <span className="cmds-docs-elevation-category">{categoryName}</span>
            {children}
        </div>
    )
}

export {ElevationCategory};