import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {GlobalHotKeys, HotKeys} from 'react-hotkeys';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {Notification, NotificationInboxActions, NotificationInboxAction} from '../CmHeader.types';
import {NotificationCounter} from './NotificationCounter';
import {NotificationPopup} from './NotificationPopup';
import {NotificationButton} from './NotificationButton';
import {focusNextElementInList, focusPreviousElementInList, focusFirstElement} from '../CmHeaderUtils';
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


    menuPanel: any;
    trigger: any;

    constructor(props: NotificationInboxProps) {

        super(props);

        this.state = {
            isInboxVisible: false,
            hasOpened: false,
        };

        this.menuPanel = React.createRef();
        this.trigger = React.createRef();
    }

    componentDidUpdate(prevProps: any, prevState: any) {

        const {isInboxVisible: prevIsInboxVisible} = prevState;
        const {isInboxVisible} = this.state;

        // if it's going to false, set focus to the trigger
        if (isInboxVisible === false && prevIsInboxVisible === true) {
            const {trigger} = this;

            const {current} = trigger;

            current.focus();

        }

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


    downMenu = (event?: KeyboardEvent) => {
        event!.preventDefault();
        const menu = this.menuPanel.current

        focusNextElementInList(menu);

    }

    enterMenu = (event?: KeyboardEvent) => {
        event!.preventDefault();

        this.setState((currentState) => {

            const {isInboxVisible} = currentState;

            return {
                isInboxVisible: !isInboxVisible,
            }
        }, () => {
            const menu = this.menuPanel.current;

            focusFirstElement(menu);

        });

    }

    upMenu = (event?: KeyboardEvent) => {
        event!.preventDefault();
        const menu = this.menuPanel.current;

        focusPreviousElementInList(menu);

    }

    preventScroll = (event?: KeyboardEvent) => {
        event!.preventDefault();
    }


    render() {
        const {notifications} = this.props;
        const {actionOnNotification} = this.props.actions;
        const {isInboxVisible, hasOpened} = this.state;
        const unseenNotifications = !notifications.every((x) => x.seen) && !hasOpened;
        const hasNotifications = unseenNotifications || notifications.length > 0;

        return (
                <div className={classNames('cmds-notification-inbox', unseenNotifications && 'has-new-notification')}>
                    {unseenNotifications && (
                        <NotificationCounter notifications={notifications} />
                    )}
                    {isInboxVisible && (
                        <ReactClickOutside id="notification-inbox" callback={this.onClickOutside}>
                            <HotKeys keyMap={{DOWN: ['ArrowDown'], UP: ['ArrowUp'], CLOSE: ['tab', 'Escape', 'shift+tab'], SPACE: ['Space']}} handlers={{CLOSE: this.onClickOutside, DOWN: this.downMenu, UP: this.upMenu, SPACE: this.preventScroll}}>
                                <NotificationPopup ref={this.menuPanel} notifications={notifications} actionOnNotification={actionOnNotification} />
                            </HotKeys>
                        </ReactClickOutside>
                    )}
                    <HotKeys keyMap={{ENTER: ['Enter', 'Space', 'ArrowDown']}} handlers={{ENTER: this.enterMenu}}>
                        <NotificationButton ref={this.trigger} isActive={(isInboxVisible || hasNotifications)} onNotificationButtonClick={this.onNotificationButtonClick} />
                    </HotKeys>
                </div>
        );
    }
}

export {NotificationInbox};
