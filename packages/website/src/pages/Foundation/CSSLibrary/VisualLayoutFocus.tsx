import React from 'react';
import {Spacing} from '../../../components/Spacing';
import {LayoutExample} from '../Layout/LayoutExample';

const VisualLayoutFocus = () => {
    return (
        <React.Fragment>
            <h3>Focus button</h3>
            <LayoutExample>
                <Spacing inside="24" between="24">
                    <button className="cmds-focus-button">Testing button</button>
                </Spacing>
            </LayoutExample>
        </React.Fragment>
    );
};

export {VisualLayoutFocus};
