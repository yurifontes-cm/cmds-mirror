import React from 'react';
import classNames from 'classnames';
import './ComponentStatusLabel.css';

interface ComponentStatusLabelProps {
    status: string;
}

const ComponentStatusLabel = ({status}: ComponentStatusLabelProps) => {

    const classList = classNames({
        'c-component-status': true,
        [`c-component-status--${status}`]: status,
    });


    return (
        <span className={classList}>
            {status}
        </span>
    );
};

export {ComponentStatusLabel};
