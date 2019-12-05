import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {GlobalHotKeys} from 'react-hotkeys';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {Notification, NotificationInboxActions, NotificationInboxAction} from '../CmHeader.types';
import './NotificationInbox.scss';

interface NotificationInboxProps {
    actions: NotificationInboxActions;
    notifications: Notification[];
}

interface NotificationInboxState {
    isInboxVisible: boolean;
    hasOpened: boolean;
}

class NotificationInbox extends PureComponent<NotificationInboxProps, NotificationInboxState> {
    static propTypes = {
        /** Notification data  */
        notifications: PropTypes.array,
        /** Callbacks for when a notifications is seen, read or actioned on */
        actions: PropTypes.objectOf(PropTypes.func),
    };

    static defaultProps = {
        actions: {
            actionOnNotification: (action: NotificationInboxAction, notificationType?: number) => {},
        },
        notifications: [],
    };

    constructor(props: NotificationInboxProps) {
        super(props);

        this.state = {
            isInboxVisible: false,
            hasOpened: false,
        };
    }

    onNotificationButtonClick = () => {
        const {actionOnNotification} = this.props.actions;

        if (!this.state.hasOpened) {
            actionOnNotification(NotificationInboxAction.SEEN);
        }

        this.setState({
            isInboxVisible: !this.state.isInboxVisible,
            hasOpened: true,
        });
    };

    onClickOutside = () => {
        this.setState({
            isInboxVisible: false,
        });
    };

    render() {
        const {notifications} = this.props;
        const {actionOnNotification} = this.props.actions;
        const {isInboxVisible, hasOpened} = this.state;
        const unseenNotifications = !notifications.every((x) => x.seen) && !hasOpened;
        const hasNotifications = unseenNotifications || notifications.length > 0;

        return (
            <ReactClickOutside id="notification-inbox" callback={this.onClickOutside}>
                <div className={classNames('cmds-notification-inbox', unseenNotifications && 'has-new-notification')}>
                    {unseenNotifications && (
                        <div className="cmds-notification-inbox__count">
                            {notifications.filter((x) => !x.seen).length}
                        </div>
                    )}
                    {isInboxVisible && (
                        <GlobalHotKeys keyMap={{CLOSE: ['tab', 'Escape', 'shift+tab']}} handlers={{CLOSE: this.onClickOutside}}>
                        <div className="cmds-notification-inbox__message-box" aria-hidden="true">
                            <ul className="cmds-notification-inbox__list">
                                <li className="cmds-notification-inbox__item cmds-notification-inbox__heading">
                                    <span className="cmds-notification-inbox__title">Notifications</span>
                                    {notifications.length > 0 && (
                                        <button
                                            onClick={() => actionOnNotification(NotificationInboxAction.READ)}
                                            disabled={notifications.every((x) => x.read)}
                                            aria-live="polite" className="cmds-button cmds-button--link-secondary qa-button-mark-all cmds-notification-inbox__markall"
                                            id="mark-all">
                                            <span className="cmds-button__inner">
                                                <span className="cmds-button__text-wrapper">
                                                    <span className="cmds-button__text">Mark all as read</span>
                                                </span>
                                            </span>
                                        </button>
                                    )}
                                </li>
                                <li className="cmds-notification-inbox__item">
                                    {!notifications.length ? (
                                        <div className="cmds-notification-inbox__init">
                                            <svg
                                                className="cmds-notification-inbox__message-svg is-gray"
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 512 512">
                                                <path d="M467.812 431.851l-36.629-61.056a181.363 181.363 0 0 1-25.856-93.312V224c0-67.52-45.056-124.629-106.667-143.04V42.667C298.66 19.136 279.524 0 255.993 0s-42.667 19.136-42.667 42.667V80.96C151.716 99.371 106.66 156.48 106.66 224v53.483c0 32.853-8.939 65.109-25.835 93.291L44.196 431.83a10.653 10.653 0 0 0-.128 10.752c1.899 3.349 5.419 5.419 9.259 5.419H458.66c3.84 0 7.381-2.069 9.28-5.397 1.899-3.329 1.835-7.468-.128-10.753zM188.815 469.333C200.847 494.464 226.319 512 255.993 512s55.147-17.536 67.179-42.667H188.815z" />
                                            </svg>

                                            <h2>No new updates</h2>
                                            <p>Notifications for your account will appear here.</p>
                                        </div>
                                    ) : (
                                        notifications.map(
                                            (
                                                {
                                                    linkText,
                                                    title,
                                                    message,
                                                    timestamp,
                                                    timestampUtc,
                                                    read,
                                                    notificationType,
                                                },
                                                index
                                            ) => (
                                                <div
                                                    className="cmds-notification-inbox__message cmds-drop-down-menu__link  qa-notification-inbox-link"
                                                    key={`notification-center-notifications-${index}`}
                                                    onClick={() =>
                                                        actionOnNotification(
                                                            NotificationInboxAction.ACTION,
                                                            notificationType
                                                        )
                                                    }>
                                                    <div>
                                                        <h2>{title}</h2>
                                                        <p>{message}</p>
                                                        {linkText && (
                                                            <button
                                                                aria-live="polite"
                                                                className={`cmds-button cmds-button--link cmds-notification-inbox__message-link qa-button-${linkText.replace(' ', '-').toLowerCase()}`}
                                                                id={linkText.replace(' ', '-').toLowerCase()}>
                                                                <span className="cmds-button__inner">
                                                                    <span className="cmds-button__text-wrapper">
                                                                        <span className="cmds-button__text">{linkText}</span>
                                                                    </span>
                                                                </span>
                                                            </button>
                                                        )}
                                                        <span className="cmds-notification-inbox__message-time">
                                                            <time dateTime={timestampUtc}>{timestamp}</time>
                                                        </span>
                                                    </div>
                                                    <span
                                                        className={classNames(
                                                            'cmds-notification-inbox__message-dot',
                                                            read && 'has-read'
                                                        )}
                                                    />
                                                </div>
                                            )
                                        )
                                    )}
                                </li>
                            </ul>
                            <span className="cmds-notification-inbox-arrow" aria-hidden="true">
                                <svg className="cmds-notification-inbox-arrow__svg">
                                    <polygon points="6 0 12 6 0 6" />
                                </svg>
                                <span className="cmds-notification-inbox-arrow__svg-overlap" />
                            </span>
                        </div>
                        </GlobalHotKeys>
                    )}
                    <button aria-live="polite" id="notification-button" onClick={this.onNotificationButtonClick} className="cmds-button cmds-button--none cmds-button--icon-only qa-button-notification-button cmds-notification-inbox__btn">
                        <span className="cmds-button__inner">
                            <span className="cmds-button__svg-title"></span>
                            <span className="cmds-button__text-wrapper">
                                <span className="cmds-g-visuallyhidden">Toggle notification inbox</span>
                                <svg
                                    className={classNames(
                                        'cmds-notification-inbox__svg',
                                        (isInboxVisible || hasNotifications) && 'is-active'
                                    )}
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 512 512">
                                    <path d="M467.812 431.851l-36.629-61.056a181.363 181.363 0 0 1-25.856-93.312V224c0-67.52-45.056-124.629-106.667-143.04V42.667C298.66 19.136 279.524 0 255.993 0s-42.667 19.136-42.667 42.667V80.96C151.716 99.371 106.66 156.48 106.66 224v53.483c0 32.853-8.939 65.109-25.835 93.291L44.196 431.83a10.653 10.653 0 0 0-.128 10.752c1.899 3.349 5.419 5.419 9.259 5.419H458.66c3.84 0 7.381-2.069 9.28-5.397 1.899-3.329 1.835-7.468-.128-10.753zM188.815 469.333C200.847 494.464 226.319 512 255.993 512s55.147-17.536 67.179-42.667H188.815z" />
                                </svg>
                            </span>
                        </span>
                    </button>
                </div>
            </ReactClickOutside>
        );
    }
}

export {NotificationInbox};
