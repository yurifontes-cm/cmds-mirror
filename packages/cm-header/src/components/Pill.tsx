import React, {PureComponent} from 'react';
import './pill.scss';

interface Props {
    text: string;
    link: string;
}

class Pill extends PureComponent<Props> {
    render() {
        const {text, link} = this.props;

        return (
            <a className="cmds-header__pill"
                href={link}>
                {text}
            </a>
        );
    }
}

export {Pill};
