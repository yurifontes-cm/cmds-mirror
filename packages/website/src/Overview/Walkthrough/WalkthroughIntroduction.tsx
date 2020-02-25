import React from 'react';
import {Spacing} from '@cmds/spacing';
import {Divider} from '@cmds/divider';

const WalkthroughIntroduction = ({heading, children}) => {
    return (
        <React.Fragment>
            <Spacing bottom="base">
                <h1 className="doc-h1">{heading}</h1>
            </Spacing>

            <Spacing bottom="medium">
                <p className="c-walkthrough-introduction">
                    {children}
                </p>
                <Spacing top="small">
                    <Divider />
                </Spacing>
            </Spacing>
        </React.Fragment>
    );
}

export {WalkthroughIntroduction};