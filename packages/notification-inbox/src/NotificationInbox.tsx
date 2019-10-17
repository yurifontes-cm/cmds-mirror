import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {Button} from '@cmds/button';
import './NotificationInbox.scss';

interface NotificationInboxProps {
    children: React.ReactNode | string;
}
/**
 * Write your component purpose here.
 */
class NotificationInbox extends PureComponent<NotificationInboxProps> {
    static propTypes = {
        children: PropTypes.node,
    };

    static defaultProps = {
        someProp: 'yep',
    };

    render() {
        const {children} = this.props;

        return (
            <div className="c-header-notification">
                <div className="c-header-notification__count"></div>
                <Button id="notification-button" className="c-header-notification__btn">
                    <svg
                        className="c-header-notification__svg"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 512 512">
                        <path d="M467.812 431.851l-36.629-61.056a181.363 181.363 0 0 1-25.856-93.312V224c0-67.52-45.056-124.629-106.667-143.04V42.667C298.66 19.136 279.524 0 255.993 0s-42.667 19.136-42.667 42.667V80.96C151.716 99.371 106.66 156.48 106.66 224v53.483c0 32.853-8.939 65.109-25.835 93.291L44.196 431.83a10.653 10.653 0 0 0-.128 10.752c1.899 3.349 5.419 5.419 9.259 5.419H458.66c3.84 0 7.381-2.069 9.28-5.397 1.899-3.329 1.835-7.468-.128-10.753zM188.815 469.333C200.847 494.464 226.319 512 255.993 512s55.147-17.536 67.179-42.667H188.815z" />
                    </svg>
                </Button>

                <div className="c-header-notification__message-box " aria-hidden="true">
                    <ul className="cmds-notification-inbox__list">
                        <li className="c-header-notification__item c-header-notification__heading">
                            <span className="c-header-notification__title">Notifications</span>
                            <Button id="mark-all" className="" href="#">
                                Mark all as read
                            </Button>
                        </li>
                        <li className="c-header-notification__item">
                            <div className="c-header-notification__message">
                                <svg
                                    className="c-header-notification__message-svg is-gray"
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 512 512">
                                    <path d="M467.812 431.851l-36.629-61.056a181.363 181.363 0 0 1-25.856-93.312V224c0-67.52-45.056-124.629-106.667-143.04V42.667C298.66 19.136 279.524 0 255.993 0s-42.667 19.136-42.667 42.667V80.96C151.716 99.371 106.66 156.48 106.66 224v53.483c0 32.853-8.939 65.109-25.835 93.291L44.196 431.83a10.653 10.653 0 0 0-.128 10.752c1.899 3.349 5.419 5.419 9.259 5.419H458.66c3.84 0 7.381-2.069 9.28-5.397 1.899-3.329 1.835-7.468-.128-10.753zM188.815 469.333C200.847 494.464 226.319 512 255.993 512s55.147-17.536 67.179-42.667H188.815z" />
                                </svg>

                                <h2>You don’t have any notifications yet.</h2>
                                <p>Activity on your account will appear here.</p>
                            </div>
                            <a
                                className="c-header-notification__message c-drop-down-menu__link  qa-drop-down-menu-list-link-help"
                                href="/help-doc/campus-home"
                                target="_blank"
                                rel="noopener">
                                <span className="c-header-notification__message-dot"></span>
                                <div>
                                    <h2>Protect your account against password theft</h2>
                                    <p>
                                        Enable two-step verification to add a second layer of protection to your
                                        account.
                                    </p>
                                    <span>2 hours ago</span>
                                </div>
                            </a>
                        </li>
                    </ul>
                    <span className="c-drop-down-menu__arrow c-drop-down-menu__arrow--right" aria-hidden="true">
                        <svg className="c-drop-down-menu__arrow-svg"></svg>
                        <span className="c-drop-down-menu__arrow-svg-overlap"></span>
                    </span>
                </div>
            </div>
        );
    }
}

export {NotificationInbox};
