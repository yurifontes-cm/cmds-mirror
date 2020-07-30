import React, {useEffect, useState} from 'react';
import {Banner} from '@cmds/banner';

const BannerPreview = () => (
    <React.Fragment>
        <Banner id="wat" appearance="info" heading="Your engagement segments are being calculated">
            <p>
                It can take up to 48 hours to set up your engagement segments for the first time, but it’s usually less.
            </p>
        </Banner>
    </React.Fragment>
);

export {BannerPreview};
