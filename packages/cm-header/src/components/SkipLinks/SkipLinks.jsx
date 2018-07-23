import React from 'react';
import {I18N} from '../../CmHeader.constants';
import {LINKS_SKIP} from '../../CMHeader.links';


const SkipLinks = () => (
    <ul className="h-hide-visually"
        id="skip-links"
        tabIndex="-1"
    >
        <li>
            <a href={LINKS_SKIP.SKIP_PRIMARY_NAVIGATION}>{I18N.SKIP_PRIMARY_NAVIGATION}</a>
        </li>
        <li>
            <a href={LINKS_SKIP.SKIP_SECONDARY_NAVIGATION}>{I18N.SKIP_SECONDARY_NAVIGATION}</a>
        </li>
        <li>
            <a href={LINKS_SKIP.SKIP_MAIN_CONTENT}>{I18N.SKIP_MAIN_CONTENT}</a>
        </li>
    </ul>
);

export {SkipLinks};
