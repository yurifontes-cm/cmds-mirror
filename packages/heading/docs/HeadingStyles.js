import React from 'react';
import {Heading} from '../../heading/src';

import '../src/Heading.scss';

const HeadingStyles = () => (
    <div>
        <h2>Default</h2>
        <Heading>Getting The Team Back Together</Heading>
        <hr />
        <h2>Heading with rank 4</h2>
        <Heading rank="4">Dancin’ & Romancin’</Heading>
        <hr />
        <h2>Heading with supplementary text</h2>
        <Heading supplementaryText="Jeremy Neale">Let Me Go Out In Style</Heading>
        <hr />
        <h2>Heading with type title</h2>
        <Heading
            supplementaryText="Jeremy Neale"
            type="title"
        >In Stranger Times</Heading>
    </div>
);

export {HeadingStyles};
