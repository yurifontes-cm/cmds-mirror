import React from 'react';
import {Spacing} from '@cmds/spacing';
import {WalkthroughIntroduction} from './../WalkthroughIntroduction';
import {Banner} from '@cmds/banner';

const UsingPreviewApp = () => {
    return (
        <React.Fragment>
            <WalkthroughIntroduction heading="Using the Preview App">
                A guide on setting up the preview app for your custom components.
            </WalkthroughIntroduction>
            <Spacing top="small" bottom="small">
                <Banner appearance="caution" heading="Work in progress">
                    This article is currently being worked on please ignore or use at your own risk.
                </Banner>
            </Spacing>
            <p>
                The Preview app is way UI services can easily navigate through all the different permutations a CMDS
                component can take. It is good for checking breaking changes and confirming design and component
                interaction. It also helps define component boundaries, ensuring you component is self contained. You
                can use the preview app to test and explore custom components in your UI without the server.
            </p>

            <Spacing top="medium" bottom="small">
                <h3>Step1: Some heading</h3>
            </Spacing>
        </React.Fragment>
    );
};

export {UsingPreviewApp};
