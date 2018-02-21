import React from 'react';
import {BannerExamples} from './BannerExamples';
import BannerExamplesSrc from '!raw-loader!./BannerExamples.js';

export const examples = [
    {
        title: 'Banner appearance styles',
        render: BannerExamples,
        source: BannerExamplesSrc,
    },
];
