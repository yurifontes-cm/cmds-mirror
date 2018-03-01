import React from 'react';
import {Banner} from '../../banner/src';

const BannerExamples = () => (
    <React.Fragment>
        <h2 className="cmds-heading-title">Default (unstyled) banner</h2>
        <Banner>
            Good morning.
        </Banner>
        <h2 className="cmds-heading-title">Information banner</h2>
        <Banner appearance="info">
            Make sure you purchase a ticket for the lottery.
        </Banner>
        <h2 className="cmds-heading-title">Success banner</h2>
        <Banner appearance="success">
            Congratulations. You have won.
        </Banner>
        <h2 className="cmds-heading-title">Error banner</h2>
        <Banner appearance="error">
            Oh no, something has gone wrong.
        </Banner>
    </React.Fragment>
);

export {BannerExamples};
