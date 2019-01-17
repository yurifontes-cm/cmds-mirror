import React, {PureComponent} from 'react';
import classNames from 'classnames';
import {Icon} from '@cmds/icon';

interface Props {
    children: React.ReactNode;
    className?: string;
    position?: string;
    id: string;
}

class DropDownMenu extends PureComponent<Props> {
    render() {
        const {children, className, position, id} = this.props;

        // position might need a default

        return (
            <div
                className={classNames(
                    {
                        'c-drop-down-menu': true,
                        [`c-drop-down-menu--${position}`]: true,
                        'js-menu-button-target': true,
                        'qa-menu-target': true,
                        'is-visible': true,
                    },
                    className
                )}
                id={id}
            >
                {children}
                <span className="c-drop-down-menu__arrow">
                    <Icon className="c-drop-down-menu__arrow-svg"
                        viewBox="0 0 12 6">
                        <polygon points="6 0 12 6 0 6" />
                    </Icon>
                    <span className="c-drop-down-menu__arrow-svg-overlap" />
                </span>
            </div>
        );
    }
}
export {DropDownMenu};
