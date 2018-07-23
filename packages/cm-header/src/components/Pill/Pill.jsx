import React from 'react';

const Pill = ({text, link}) => (
    <a className="c-pill c-pill--primary c-pill--hover"
        href={link}>
        {text}
    </a>
);

export {Pill};
