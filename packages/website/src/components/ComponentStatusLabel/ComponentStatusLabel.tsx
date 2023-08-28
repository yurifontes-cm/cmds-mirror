import React from 'react';
import classNames from 'classnames';
import './ComponentStatusLabel.css';

interface ComponentStatusLabelProps {
    status: string;
}

const componentLabelMapper = (status: string) => {

    switch (status) {
        case 'under-review':
            return 'Under review';
        case 'stable':
            return 'Stable';
        case 'experimental':
            return 'Experimental';
        case 'deprecated':
            return 'Deprecated';
        default:
            return status;
    }
}

const ComponentStatusLabel = ({status}: ComponentStatusLabelProps) => {

    const classList = classNames({
        'c-component-status': true,
        [`c-component-status--${status}`]: status,
    });


    return (
        <span className={classList}>
            {componentLabelMapper(status)}
        </span>
    );
};

export {ComponentStatusLabel};
