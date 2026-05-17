import React, {PureComponent, useRef, useEffect, useState, useContext} from 'react';
import classNames from 'classnames';
import {GlobalHotKeys, HotKeys} from 'react-hotkeys';
import {ReactClickOutside} from '@cm-utils/react-click-outside';
import {Notification, NotificationInboxActions, NotificationInboxAction} from '../../CmHeader.types';
import {NotificationCounter} from './NotificationCounter';
import {NotificationPopup} from './NotificationPopup';
import {NotificationButton} from './NotificationButton';
import {focusNextElementInList, focusPreviousElementInList, focusFirstElement} from '../../CmHeaderUtils';
import './NotificationInbox.scss';
import {usePrevious} from '@cm-utils/use-previous';
import {ActiveLayerContext} from '../../ActiveLayerContext';

interface NotificationInboxProps {
    actions: NotificationInboxActions;
    notifications: Notification[];
}

function NotificationInbox({notifications = [], actions = {actionOnNotification: () => {}}}: NotificationInboxProps) {
    const menuPanel = useRef(null);
    const trigger = useRef(null);

    const {setHeaderLayer} = useContext(ActiveLayerContext);

    const [isInboxVisible, setInboxVisible] = useState(false);
    const [hasOpened, setHasOpened] = useState(false);
    const prevInboxVisible = usePrevious(isInboxVisible);

    useEffect(() => {
        setHeaderLayer(isInboxVisible);
        if (isInboxVisible === false && prevInboxVisible === true) {
            const target = trigger.current!;

            (target as HTMLElement).focus();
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

    const closeInbox = () => {
        setInboxVisible(false);
    };

    const downMenu = (event?: KeyboardEvent) => {
        event!.preventDefault();
        const menu = menuPanel.current!;

        focusNextElementInList(menu);
    };

    const enterMenu = (event?: KeyboardEvent) => {
        event!.preventDefault();

        setInboxVisible(true);

        const menu = menuPanel!.current!;

        focusFirstElement(menu);
    };

    const upMenu = (event?: KeyboardEvent) => {
        event!.preventDefault();
        const menu = menuPanel.current!;

        focusPreviousElementInList(menu);
    };

    const preventScroll = (event?: KeyboardEvent) => {
        event!.preventDefault();
    };

    const {actionOnNotification} = actions;

    const unseenNotifications = !notifications.every((x) => x.seen) && !hasOpened;
    const hasNotifications = unseenNotifications || notifications.length > 0;

    return (
        <div className={classNames('cmds-notification-inbox', unseenNotifications && 'has-new-notification')}>
            {unseenNotifications && <NotificationCounter notifications={notifications} />}
            {isInboxVisible && (
                <ReactClickOutside excludeIds={['notification-button']} id="notification-inbox" callback={closeInbox}>
                    <HotKeys
                        keyMap={{
                            DOWN: ['ArrowDown'],
                            UP: ['ArrowUp'],
                            CLOSE: ['Tab', 'Escape', 'shift+tab'],
                            SPACE: ['Space'],
                        }}
                        handlers={{CLOSE: closeInbox, DOWN: downMenu, UP: upMenu, SPACE: preventScroll}}>
                        <div ref={menuPanel}>
                            <NotificationPopup
                                onClose={closeInbox}
                                notifications={notifications}
                                actionOnNotification={actionOnNotification}
                            />
                        </div>
                    </HotKeys>
                </ReactClickOutside>
            )}
            <HotKeys
                keyMap={{ENTER: ['Enter', 'Space', 'ArrowDown'], CLOSE: ['Tab', 'Shift+Tab', 'Escape']}}
                handlers={{ENTER: enterMenu, CLOSE: closeInbox}}>
                <NotificationButton
                    ref={trigger}
                    isActive={isInboxVisible || hasNotifications}
                    onNotificationButtonClick={onNotificationButtonClick}
                />
            </HotKeys>
        </div>
    );
}

export {NotificationInbox};
