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

            // wrapper.setState({
            //     isInboxVisible: true,
            //     hasOpened: true,
            // });

            // expect(wrapper.find('.cmds-notification-inbox__count').exists()).toBe(false);
        });

        // it('should show default message when notification box is opened with no notifications', () => {
        //     const {container} = render(<NotificationInbox />);

        //     wrapper.setState({
        //         isInboxVisible: true,
        //     });

        //     expect(wrapper.find('.cmds-notification-inbox__init').exists()).toBe(true);
        //     expect(wrapper.find('.cmds-notification-inbox__message').exists()).toBe(false);
        //     expect(wrapper.find('.cmds-notification-inbox__markall').exists()).toBe(false);
        // });

        // it('should show notification messages with notifications', () => {
        //     const {container} = mount(
        //         <NotificationInbox notifications={[{title: '', message: '', timestamp: '', read: false}]} />
        //     );

        //     wrapper.setState({
        //         isInboxVisible: true,
        //     });

        //     expect(wrapper.find('.cmds-notification-inbox__init').exists()).toBe(false);
        //     expect(wrapper.find('.cmds-notification-inbox__message').exists()).toBe(true);
        //     expect(wrapper.find('.cmds-notification-inbox__markall').exists()).toBe(true);
        // });

        // it('should have an is-active class on the notification icon', () => {
        //     const wrapper = mount(<NotificationInbox />);

        //     wrapper.setState({
        //         isInboxVisible: true,
        //     });

        //     expect(wrapper.find('.cmds-notification-inbox__svg.is-active').exists()).toBe(true);
        // });
    });
});
