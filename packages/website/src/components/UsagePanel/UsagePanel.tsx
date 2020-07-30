import React, {useEffect, useState} from 'react';
import classNames from 'classnames';
import './UsagePanel.css';

interface Usage {
    children: React.ReactNode | React.ReactNode[];
    type: 'correct' | 'incorrect';
}

const UsagePanel = ({children, type}: Usage) => {
    const classList = classNames({
        'cmds-docs-usage-panel': true,
        [`cmds-docs-usage-panel--${type}`]: type,
    });

    return (
        <div className={classList}>
            <div className="cmds-docs-usage-panel__label">
                {type === 'correct' && 'Do'}
                {type === 'incorrect' && 'Don’t'}
            </div>
            {children}
        </div>
    );
};

export {UsagePanel};
