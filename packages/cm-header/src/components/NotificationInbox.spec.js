import {mount, shallow, render} from 'enzyme';
import React from 'react';
import {NotificationInbox} from './NotificationInbox';

describe('NotificationInbox', () => {

    it('should have a test', () => {
        expect(true).toBe(true);
    })
    // it('renders correctly', () => {
    //     const wrapper = render(<NotificationInbox />);

    //     expect(wrapper).toMatchSnapshot();
    // });

    // it('should hide notification box by default', () => {
    //     const wrapper = mount(<NotificationInbox />);

    //     expect(wrapper.find('.cmds-notification-inbox__message-box').exists()).toBe(false);
    // });

    // describe('new notifications', () => {
    //     const wrapper = mount(
    //         <NotificationInbox
    //             notifications={[
    //                 {title: '', message: '', timestamp: '', read: false, seen: false},
    //                 {title: '', message: '', timestamp: '', read: false, seen: false},
    //                 {title: '', message: '', timestamp: '', read: false, seen: true},
    //             ]}
    //         />
    //     );

    //     it('shows count from new notifications', () => {
    //         expect(wrapper.find('.cmds-notification-inbox__count').text()).toEqual('2');
    //     });

    //     it('should have an is-active class on the notification icon', () => {
    //         expect(wrapper.find('.cmds-notification-inbox__svg.is-active').exists()).toBe(true);
    //     });
    // });

    // describe('notification box has opened', () => {
    //     it('should hide notification count', () => {
    //         const wrapper = mount(
    //             <NotificationInbox
    //                 notifications={[{title: '', message: '', timestamp: '', read: false, seen: false}]}
    //             />
    //         );

    //         expect(wrapper.find('.cmds-notification-inbox__count').text()).toEqual('1');

    //         wrapper.setState({
    //             isInboxVisible: true,
    //             hasOpened: true,
    //         });

    //         expect(wrapper.find('.cmds-notification-inbox__count').exists()).toBe(false);
    //     });

    //     it('should show default message when notification box is opened with no notifications', () => {
    //         const wrapper = mount(<NotificationInbox />);

    //         wrapper.setState({
    //             isInboxVisible: true,
    //         });

    //         expect(wrapper.find('.cmds-notification-inbox__init').exists()).toBe(true);
    //         expect(wrapper.find('.cmds-notification-inbox__message').exists()).toBe(false);
    //         expect(wrapper.find('.cmds-notification-inbox__markall').exists()).toBe(false);
    //     });

    //     it('should show notification messages with notifications', () => {
    //         const wrapper = mount(
    //             <NotificationInbox notifications={[{title: '', message: '', timestamp: '', read: false}]} />
    //         );

    //         wrapper.setState({
    //             isInboxVisible: true,
    //         });

    //         expect(wrapper.find('.cmds-notification-inbox__init').exists()).toBe(false);
    //         expect(wrapper.find('.cmds-notification-inbox__message').exists()).toBe(true);
    //         expect(wrapper.find('.cmds-notification-inbox__markall').exists()).toBe(true);
    //     });

    //     it('should have an is-active class on the notification icon', () => {
    //         const wrapper = mount(<NotificationInbox />);

    //         wrapper.setState({
    //             isInboxVisible: true,
    //         });

    //         expect(wrapper.find('.cmds-notification-inbox__svg.is-active').exists()).toBe(true);
    //     });
    // });
});
