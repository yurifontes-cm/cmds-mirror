import React from 'react';
import {Spacing} from '@cmds/spacing';
import {WalkthroughIntroduction} from './../WalkthroughIntroduction';

const UsingPreviewApp = () => {
    return (
        <React.Fragment>
            <WalkthroughIntroduction heading="Using the Preview App">
                The Preview app is way UI services can easily navigate through all the different permutations a CMDS
                component can take. It is good for checking breaking changes and confirming design and component
                interaction. It also helps define component boundaries, ensuring you component is self contained. You
                can use the preview app to test and explore custom components in your UI without the server.
            </WalkthroughIntroduction>

            <p>Intro copy</p>

            <Spacing top="medium" bottom="small">
                <h3>Step1: Some heading</h3>
            </Spacing>
        </React.Fragment>
    );
};

export {UsingPreviewApp};
