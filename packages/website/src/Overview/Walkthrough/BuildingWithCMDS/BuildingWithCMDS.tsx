import React from 'react';
import {Spacing} from '@cmds/spacing';
import {WalkthroughIntroduction} from './../WalkthroughIntroduction';
import {Banner} from '@cmds/banner';

const BuildingWithCMDS = () => {
    return (
        <React.Fragment>
            <WalkthroughIntroduction heading="Building your first app with CMDS">
                Blah blah blah CMDS
            </WalkthroughIntroduction>
            <Spacing top="small" bottom="small">
                <Banner appearance="caution" heading="Work in progress">
                    This article is currently being worked on please ignore or use at your own risk.
                </Banner>
            </Spacing>
            <p>Intro copy</p>

            <Spacing top="medium" bottom="small">
                <h3>Step1: Some heading</h3>
            </Spacing>
        </React.Fragment>
    );
};

export {BuildingWithCMDS};
