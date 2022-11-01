import React, {useEffect, useState} from 'react';
import {VisualLayoutGrouping} from './VisualLayoutGrouping';
import {VisualLayoutCenterAlignment} from './VisualLayoutCenterAlignment';
import {VisualLayoutPinned} from './VisualLayoutPinned';
import {VisualLayoutTextContent} from './VisualLayoutTextContent';
import {VisualLayoutPositioning} from './VisualLayoutPositioning';
import {VisualLayoutFocus} from './VisualLayoutFocus';
import {VisualComponents} from './VisualComponents';

export const VisualCssExamples = {
    'layout-grouping': VisualLayoutGrouping,
    'layout-center-alignment': VisualLayoutCenterAlignment,
    'layout-pinned': VisualLayoutPinned,
    'text-content-utilities': VisualLayoutTextContent,
    positioning: VisualLayoutPositioning,
    focus: VisualLayoutFocus,
    components: VisualComponents,
};
