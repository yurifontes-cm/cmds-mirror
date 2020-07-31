import React, {useEffect, useState} from 'react';
import classNames from 'classnames';
import './Alert.css';

interface Alert {
    appearance: 'info' | 'error' | 'caution';
    children: React.ReactNode;
}
const Alert = ({children, appearance}: Alert) => {
    const classList = classNames({
        'cmds-docs-alert': true,
        [`cmds-docs-alert--${appearance}`]: appearance,
    });

    return <div className={classList}>{children}</div>;
};

export {Alert};
