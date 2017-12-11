import {DefaultInput} from './DefaultInput';
import DefaultInputSrc from '!raw-loader!./DefaultInput.js';
import {PlaceholderInput} from './PlaceholderInput';
import PlaceholderInputSrc from '!raw-loader!./PlaceholderInput.js';
import {ErrorInput} from './ErrorInput';
import ErrorInputSrc from '!raw-loader!./ErrorInput.js';

export const examples = [
    {
        title: 'Default',
        render: DefaultInput,
        source: DefaultInputSrc,
    },
    {
        title: 'Placeholder',
        render: PlaceholderInput,
        source: PlaceholderInputSrc,
    },
    {
        title: 'Error',
        render: ErrorInput,
        source: ErrorInputSrc,
    },
];
