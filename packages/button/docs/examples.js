import React from 'react';
import { ButtonFlavours } from './ButtonFlavours';
import buttonFlavoursSrc from '!raw-loader!./ButtonFlavours.js';

export const examples = [
    {
        title: 'Button Flavours',
        render: ButtonFlavours,
        source: buttonFlavoursSrc,
    },
];

export const description = () => <div>Button Flavours</div>;
