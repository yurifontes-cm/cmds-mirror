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
import {ActiveLayerContext} from '../ActiveLayerContext';

interface NotificationInboxProps {
    actions: NotificationInboxActions;
    notifications: Notification[];
}

interface NotificationInboxState {
    isInboxVisible: boolean;
    hasOpened: boolean;
}

const NotificationInbox = ({
    notifications = [],
    actions = {actionOnNotification: (action: NotificationInboxAction, notificationType?: number) => {}},
}: NotificationInboxProps) => {
    const menuPanel = useRef(null);
    const trigger = useRef(null);

    const {setHeaderLayer} = useContext(ActiveLayerContext);

    const [isInboxVisible, setInboxVisible] = useState(false);
    const [hasOpened, setHasOpened] = useState(false);
    const prevInboxVisible = usePrevious(isInboxVisible);

    useEffect(() => {
        setHeaderLayer(isInboxVisible);
        if (isInboxVisible === false && prevInboxVisible === true) {

            const {current} = trigger;

            current.focus();

        }
    }, [isInboxVisible]);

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

    const {actionOnNotification} = actions;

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

export {NotificationInbox};
