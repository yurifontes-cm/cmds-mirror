import React, {Component} from 'react';
import {Banner} from '@cmds/banner';

const BannerPreview = () => (
    <React.Fragment>
        <Banner
            appearance="info"
            heading="Your card has been saved"
        >
            <p>Make sure you purchase a ticket for the lottery.</p>
        </Banner>
    </React.Fragment>
);

export {BannerPreview};
