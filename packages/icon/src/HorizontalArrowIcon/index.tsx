import React, {PureComponent} from 'react';
import {Icon, IconSize} from '../Icon';
import {BaseIconProps} from '../Icon';
import classNames from 'classnames';

interface Props extends BaseIconProps {
    direction?: 'left' | 'right';
    size: IconSize,
}

/* eslint-disable max-len */
class HorizontalArrowIcon extends PureComponent<Props, {}> {
    static defaultProps = {
        direction: 'left',
    }

    render() {
        const {direction, ...restProps} = this.props;

        return (
            <div
                className={classNames({
                'cmds-icon-wrapper': true,
                [`cmds-icon-wrapper--${direction}`]: true,
            })}>
                <Icon
                    viewBox="0 0 14 12"
                    {...restProps}
                >
                    <path
                        d="M8.59 0L7.212 1.38 10.666 5H1.003C.45 5 0 5.444 0 6c0 .552.445 1 1.003 1h9.663l-3.454 3.622L8.59 12l5.17-5.42c.32-.336.32-.823 0-1.158L8.59 0z"
                        fillRule="evenodd"
                    />
                </Icon>
            </div>
        );
    }
}

export {HorizontalArrowIcon};
/* eslint-disable max-len */
