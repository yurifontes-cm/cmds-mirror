import {IconSizing} from './IconSizing';
import iconSizingSrc from '!raw-loader!./IconSizing.js';
import {IconVarieties} from './IconVarieties';
import iconVarietiesSrc from '!raw-loader!./IconVarieties.js';
import {TickIconDoc} from './TickIconDoc';
import tickIconDocSrc from '!raw-loader!./TickIconDoc.js';
export const examples = [
    {
        title: 'Icon Sizing',
        render: IconSizing,
        source: iconSizingSrc,
    },
    {
        title: 'Icon Varieties',
        render: IconVarieties,
        source: iconVarietiesSrc,
    },
    {
        title: 'Tick Icon',
        render: TickIconDoc,
        source: tickIconDocSrc,
    },
];
