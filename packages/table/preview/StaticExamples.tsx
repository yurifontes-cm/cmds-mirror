import React, {Component, useState} from 'react';
import {densityExamples} from './DensityExamples';
import {favoriteExamples} from './FavoriteExamples';
import {basicExamples} from './BasicExamples';
import {stickyExamples} from './StickyExamples';
import {selectableExamples} from './SelectableExamples';

export const staticExamples = [
    ...basicExamples,
    ...stickyExamples,
    ...selectableExamples,
    ...favoriteExamples,
    ...densityExamples,
];