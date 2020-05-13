import React, {PureComponent, useRef, useEffect, useState, useContext} from 'react';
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
import {usePrevious} from '@cm-utils/use-previous';

interface NotificationInboxProps {
    actions: NotificationInboxActions;
    notifications: Notification[];
}

interface NotificationInboxState {
    isInboxVisible: boolean;
    hasOpened: boolean;
}

const NotificationInbox = ({notifications, actions}: NotificationInboxProps) => {
    const menuPanel = useRef(null);
    const trigger = useRef(null);

    const [isInboxVisible, setInboxVisible] = useState(false);
    const [hasOpened, setHasOpened] = useState(false);
    const prevInboxVisible = usePrevious(isInboxVisible);

    // useEffect(() => {
    //     if (isInboxVisible === false && prevInboxVisible === true) {

    //         const {current} = trigger;

    //         current.focus();

    //     }
    // }, [isInboxVisible]);

    const onNotificationButtonClick = () => {
        const {actionOnNotification} = actions;

        if (!hasOpened) {
            actionOnNotification(NotificationInboxAction.SEEN);
        }

        setInboxVisible(!isInboxVisible);
        setHasOpened(true);
    };

    const onClickOutside = () => {
        setInboxVisible(false);
    };

    const downMenu = (event?: KeyboardEvent) => {
        event!.preventDefault();
        const menu = menuPanel.current

        focusNextElementInList(menu);

    }

    const enterMenu = (event?: KeyboardEvent) => {
        event!.preventDefault();

        setInboxVisible(true);

        //     const menu = this.menuPanel.current;

        //     focusFirstElement(menu);

        // });

    }

    const upMenu = (event?: KeyboardEvent) => {
        event!.preventDefault();
        const menu = menuPanel.current;

        focusPreviousElementInList(menu);

    }

    const preventScroll = (event?: KeyboardEvent) => {
        event!.preventDefault();
    }

    console.log('actions', actions);

    const {actionOnNotification} = actions;

    
    console.log('actionOnNotification', actionOnNotification);
    const unseenNotifications = !notifications.every((x) => x.seen) && !hasOpened;
    const hasNotifications = unseenNotifications || notifications.length > 0;

    return (
            <div className={classNames('cmds-notification-inbox', unseenNotifications && 'has-new-notification')}>
                {unseenNotifications && (
                    <NotificationCounter notifications={notifications} />
                )}
                {isInboxVisible && (
                    <ReactClickOutside id="notification-inbox" callback={onClickOutside}>
                        <HotKeys keyMap={{DOWN: ['ArrowDown'], UP: ['ArrowUp'], CLOSE: ['tab', 'Escape', 'shift+tab'], SPACE: ['Space']}} handlers={{CLOSE: onClickOutside, DOWN: downMenu, UP: upMenu, SPACE: preventScroll}}>
                            <NotificationPopup ref={menuPanel} notifications={notifications} actionOnNotification={actionOnNotification} />
                        </HotKeys>
                    </ReactClickOutside>
                )}
                <HotKeys keyMap={{ENTER: ['Enter', 'Space', 'ArrowDown']}} handlers={{ENTER: enterMenu}}>
                    <NotificationButton ref={trigger} isActive={(isInboxVisible || hasNotifications)} onNotificationButtonClick={onNotificationButtonClick} />
                </HotKeys>
            </div>
    );
}

class NotificationInboxa extends PureComponent<NotificationInboxProps, NotificationInboxState> {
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

        console.log('actions', this.props.actions);
        console.log('actionOnNotification', actionOnNotification);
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
