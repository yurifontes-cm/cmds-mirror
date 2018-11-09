import React, {PureComponent} from 'react';

class Pill extends PureComponent {
    render() {
        const {text, link} = this.props;

        return (
            <a className="c-pill c-pill--primary c-pill--hover"
                href={link}>
                {text}
            </a>
        );
    }
}

export {Pill};
