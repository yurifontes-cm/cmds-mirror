import {DefaultRangePicker} from './DefaultRangePicker';
import DefaultRangePickerSrc from '!raw-loader!./DefaultRangePicker.js';
import {SetRangePicker} from './SetRangePicker';
import SetRangePickerSrc from '!raw-loader!./SetRangePicker.js';

export const examples = [
    {
        title: 'Default',
        render: DefaultRangePicker,
        source: DefaultRangePickerSrc,
    },
    {
        title: 'Set Range',
        render: SetRangePicker,
        source: SetRangePickerSrc,
    },
];
