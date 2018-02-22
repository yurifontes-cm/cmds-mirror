import {DefaultSelect} from './DefaultSelect';
import DefaultSelectSrc from '!raw-loader!./DefaultSelect.js';
import {ErrorSelect} from './ErrorSelect';
import ErrorSelectSrc from '!raw-loader!./ErrorSelect.js';
import {OptGroupSelect} from './OptGroupSelect';
import OptGroupSelectSrc from '!raw-loader!./OptGroupSelect.js';

export const examples = [
    {
        title: 'Default',
        render: DefaultSelect,
        source: DefaultSelectSrc,
    },
    {
        title: 'Error',
        render: ErrorSelect,
        source: ErrorSelectSrc,
    },
    {
        title: 'OptGroup',
        render: OptGroupSelect,
        source: OptGroupSelectSrc,
    },
];
