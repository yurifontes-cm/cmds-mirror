import React, {Component, useState} from 'react';
import {densityExamples} from './DensityExamples';
import {basicExamples} from './BasicExamples';
import {selectableExamples} from './SelectableExamples';

export const staticExamples = [
    ...basicExamples,
    ...selectableExamples,
    ...densityExamples,
];