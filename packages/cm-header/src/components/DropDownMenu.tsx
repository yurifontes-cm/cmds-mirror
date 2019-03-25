import React, {PureComponent} from 'react';
import classNames from 'classnames';
import {Icon} from '@cmds/icon';
import './drop-down-menu.scss';

/**

.c-site-header__agency-admin .c-drop-down-menu {
    margin-top: -14px;
}

.c-drop-down-menu--agency-admin {
    margin-left: 16px;
    margin-top: -20px;
}

*/
interface Props {
    children: React.ReactNode;
    className?: string;
    position?: string;
    id: string;
    offsetTop?: number;
    offsetLeft?: number;
}

class DropDownMenu extends PureComponent<Props> {
    render() {
        const {children, className, position, id, offsetTop, offsetLeft} = this.props;

        const marginTop = offsetTop ? {marginTop: `${offsetTop}px`} : {};

        const marginLeft = offsetLeft ? {marginLeft: `${offsetLeft}px`} : {};

        const offsetStyles = {
            ...marginTop,
            ...marginLeft
        };

        return (
            <div
                className={classNames(
                    {
                        'cmds-header__drop-down-menu': true,
                        [`cmds-header__drop-down-menu--position-${position}`]: true,
                        'qa-menu-target': true
                    },
                    className
                )}
            >
                <div
                    className={classNames(
                        {
                            'cmds-header__drop-down-menu-inner': true
                        },
                        className
                    )}
                    style={offsetStyles}
                    id={id}
                >
                    {children}
                    <span className="cmds-header__drop-down-tip">
                        <Icon className="cmds-header__drop-down-arrow-icon" viewBox="0 0 12 6">
                            <polygon points="6 0 12 6 0 6" />
                        </Icon>
                        <span className="cmds-header__drop-down-arrow-icon-overlap" />
                    </span>
                </div>
            </div>
        );
    }
}
export {DropDownMenu};
