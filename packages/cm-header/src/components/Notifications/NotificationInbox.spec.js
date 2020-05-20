import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import React from 'react';
import {NotificationInbox} from './NotificationInbox';

describe('NotificationInbox', () => {

    it('renders correctly', () => {
        const {container} = render(<NotificationInbox />);

        expect(container).toMatchSnapshot();
    });

    it('should hide notification box by default', () => {
        const {container} = render(<NotificationInbox />);

        expect(container.querySelector('.cmds-notification-inbox__message-box')).toBeFalsy();
    });

    describe('new notifications', () => {
 
        it('shows count from new notifications', () => {

            const {container} = render(
            <NotificationInbox
                notifications={[
                    {title: '', message: '', timestamp: '', read: false, seen: false},
                    {title: '', message: '', timestamp: '', read: false, seen: false},
                    {title: '', message: '', timestamp: '', read: false, seen: true},
                ]}
            />
        );
            expect(container.querySelector('.cmds-notification-inbox__count').textContent).toContain('2');
        });

        it('should have an is-active class on the notification icon', () => {
            const {container} = render(
            <NotificationInbox
                notifications={[
                    {title: '', message: '', timestamp: '', read: false, seen: false},
                    {title: '', message: '', timestamp: '', read: false, seen: false},
                    {title: '', message: '', timestamp: '', read: false, seen: true},
                ]}
            />
        );
            expect(container.querySelector('.cmds-notification-inbox__svg.is-active')).toBeTruthy();
        });
    });

    describe('notification box has opened', () => {
        it('should hide notification count', () => {
            const {container} = render(
                <NotificationInbox
                    notifications={[{title: '', message: '', timestamp: '', read: false, seen: false}]}
                />
            );

            expect(container.querySelector('.cmds-notification-inbox__count').textContent).toContain('1');

            const button = container.querySelector('.qa-button-notification-button');
            fireEvent.click(button);

            expect(container.querySelector('.cmds-notification-inbox__count')).toBeFalsy();
        });

        it('should show default message when notification box is opened with no notifications', () => {
            const {container} = render(<NotificationInbox />);

            const button = container.querySelector('.qa-button-notification-button');
            fireEvent.click(button);

            expect(container.querySelector('.cmds-notification-inbox__init')).toBeTruthy();
            expect(container.querySelector('.cmds-notification-inbox__message')).toBeFalsy();
            expect(container.querySelector('.cmds-notification-inbox__markall')).toBeFalsy();
        });

        it('should show notification messages with notifications', () => {
            const {container} = render(
                <NotificationInbox notifications={[{title: '', message: '', timestamp: '', read: false}]} />
            );

            const button = container.querySelector('.qa-button-notification-button');
            fireEvent.click(button);

            expect(container.querySelector('.cmds-notification-inbox__init')).toBeFalsy();
            expect(container.querySelector('.cmds-notification-inbox__message')).toBeTruthy();
            expect(container.querySelector('.cmds-notification-inbox__markall')).toBeTruthy();
        });

        it('should have an is-active class on the notification icon', () => {
            const {container} = render(<NotificationInbox />);

           
            const button = container.querySelector('.qa-button-notification-button');
            fireEvent.click(button);

            expect(container.querySelector('.cmds-notification-inbox__svg.is-active')).toBeTruthy();
        });
    });
});
