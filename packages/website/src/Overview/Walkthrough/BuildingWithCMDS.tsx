import React from 'react';
import {Spacing} from '@cmds/spacing';
import {Highlight} from './Highlight';
import {WalkthroughIntroduction} from './WalkthroughIntroduction';


const BuildingWithCMDS = () => {
    return (
        <React.Fragment>
            <WalkthroughIntroduction heading="Building your first app with CMDS">
                Blah blah blah CMDS
            </WalkthroughIntroduction>

            <p>Intro copy</p>

            <Spacing topSize="medium" bottomSize="small">
                <h3>Step1: Some heading</h3>
            </Spacing>
        </React.Fragment>
    );
};

export {BuildingWithCMDS};