import React from 'react';
import {Banner} from '../../banner/src';

const BannerExamples = () => (
    <div>
        <h2>Default (unstyled) banner</h2>
        <Banner>
            Good morning
        </Banner>
        <h2>Information banner</h2>
        <Banner appearance="info">
            Make sure you purchase a ticket for the lottery.
        </Banner>
        <h2>Success banner</h2>
        <Banner appearance="success">
            Congratulations. You have won
        </Banner>
    </div>
);

export {BannerExamples};
