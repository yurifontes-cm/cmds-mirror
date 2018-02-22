import React from 'react';
import {RadioSingle} from './RadioSingle';
import radioSingleSrc from '!raw-loader!./RadioSingle.js';
import {RadioGroup} from './RadioGroup';
import radioGroupSrc from '!raw-loader!./RadioGroup.js';
import {RadioGroupPreSelected} from './RadioGroupPreSelected';
import radioGroupPreSelectedSrc from '!raw-loader!./RadioGroupPreSelected.js';

export const examples = [
    {
        title: 'Single Radio',
        render: RadioSingle,
        source: radioSingleSrc,
    },
    {
        title: 'Radio Group',
        render: RadioGroup,
        source: radioGroupSrc,
    },
    {
        title: 'Radio Group with pre-selected option',
        render: RadioGroupPreSelected,
        source: radioGroupPreSelectedSrc,
    },
];