import React from 'react';
import classNames from 'classnames';

const ElevationItem = ({level}) => {

    return (
        <div
            className={classNames({
            'cmds-docs-elevation-item': true,
            [`cmds-docs-elevation-item--elevation-${level}`]: true,
        })}>
        <span className="cmds-docs-elevation-item__title">Elevation {level}</span>
        <div
            className="cmds-docs-elevation-item__example"
             />
        </div>
    )
}

export {ElevationItem};