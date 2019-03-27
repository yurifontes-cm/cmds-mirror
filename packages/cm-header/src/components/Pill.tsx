import React, {PureComponent} from 'react';
import './pill.scss';

interface PillProps {
    text: string;
    link: string;
}

const Pill = ({text, link}: PillProps) => (
    <a className="cmds-header__pill" href={link}>
        {text}
    </a>
);

export {Pill};
