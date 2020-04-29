import React from 'react';
import {Spacing} from '@cmds/spacing';
import {Banner} from '@cmds/banner';
import {WalkthroughIntroduction} from './../WalkthroughIntroduction';

const BasicReact = () => {
    return (
        <React.Fragment>
            <WalkthroughIntroduction heading="Basic React">
                Hooks may be the future of CM React development, but there are many existing applications where
                non-hooks React is used. This guide is to help you understand or maintain some of CM's older React
                applications.
            </WalkthroughIntroduction>

            <Spacing top="small" bottom="small">
                <Banner appearance="caution" heading="Work in progress">
                    This article is currently being worked on please ignore or use at your own risk.
                </Banner>
            </Spacing>

            <p>Do some intro here</p>

            <Spacing top="medium" bottom="small">
                <h3>State</h3>
                <h4>Async State</h4>
                <h4>Synchronus State</h4>
            </Spacing>

            <Spacing top="medium" bottom="small">
                <h3>Component Lifecycle</h3>
                <p>Refer to React docs here, with maybe some examples in CM</p>
            </Spacing>

            <Spacing top="medium" bottom="small">
                <h3>The provider pattern</h3>
                <p>The idea behind the pattern and what can you expect from it</p>
            </Spacing>

            <Spacing top="medium" bottom="small">
                <h3>Context</h3>
                <p>How to use context without hooks</p>
            </Spacing>

            <Spacing top="medium" bottom="small">
                <h3>Pure Components</h3>
                <p>What are they for and what do they mean when you see one in the application</p>
            </Spacing>
        </React.Fragment>
    );
};

export {BasicReact};
