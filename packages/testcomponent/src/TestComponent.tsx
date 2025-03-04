import React from 'react';
import classNames from 'classnames';
import './TestComponent.scss';

interface TestComponentProps {
    /**
     * Testing the typescript annotation
     */
    children: React.ReactNode;
}


/**
 * The TestComponent exists to test publishing in CMDS.
 */
const TestComponent = ({
    children,
}: TestComponentProps) => {

    return (
        <div>{children}</div>
    )
}


export {TestComponent};
