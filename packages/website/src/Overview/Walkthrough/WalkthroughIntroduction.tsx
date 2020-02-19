import React from 'react';
import {Spacing} from '@cmds/spacing';
import {Divider} from '@cmds/divider';

const WalkthroughIntroduction = ({heading, children}) => {
    return (
        <React.Fragment>
            <Spacing bottomSize="base">
                <h1 className="doc-h1">{heading}</h1>
            </Spacing>

            <Spacing bottomSize="medium">
                <p className="c-walkthrough-introduction">
                    {children}
                </p>
                <Spacing topSize="small">
                    <Divider />
                </Spacing>
            </Spacing>
        </React.Fragment>
    );
}

export {WalkthroughIntroduction};