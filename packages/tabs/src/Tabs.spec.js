import {mount, shallow} from 'enzyme';
import React from 'react';
import {Tabs} from './Tabs';
import {Tab} from './Tab';

describe('Tabs', () => {
    it('should render correctly', () => {
        const wrapper = mount(
            <Tabs id="render" label="Subscribers">
                <Tab
                    id="active"
                    title="Active"
                >
                    Active subscribers
                </Tab>
                <Tab
                    id="unsubscribed"
                    title="Unsubscribed"
                >
                    Unsubscribed
                </Tab>
                <Tab
                    id="bounced"
                    title="Bounced"
                >
                    Bounced
                </Tab>
                <Tab
                    id="deleted"
                    title="Deleted"
                >
                    Deleted
                </Tab>
            </Tabs>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should render a bright appearance', () => {
        const wrapper = mount(
            <Tabs id="appearance-bright" label="Subscribers" appearance="bright">
                <Tab
                    id="active"
                    title="Active"
                >
                    Active subscribers
                </Tab>
                <Tab
                    id="unsubscribed"
                    title="Unsubscribed"
                >
                    Unsubscribed
                </Tab>
                <Tab
                    id="bounced"
                    title="Bounced"
                >
                    Bounced
                </Tab>
                <Tab
                    id="deleted"
                    title="Deleted"
                >
                    Deleted
                </Tab>
            </Tabs>
        );

        expect(wrapper.find('.cmds-tabs--appearance-bright').length).toEqual(1);
    });

    it('should hide the radio input', () => {
        const wrapper = mount(
            <Tabs label="Subscribers">
                <Tab
                    id="active"
                    title="Active"
                >
                    Active subscribers
                </Tab>
                <Tab
                    id="unsubscribed"
                    title="Unsubscribed"
                >
                    Unsubscribed
                </Tab>
                <Tab
                    id="bounced"
                    title="Bounced"
                >
                    Bounced
                </Tab>
                <Tab
                    id="deleted"
                    title="Deleted"
                >
                    Deleted
                </Tab>
            </Tabs>
        );

        expect(wrapper.find('.cmds-tabs__input.cmds-g-visuallyhidden').length).toEqual(4);
    });

    it('should show all tabs', () => {
        const wrapper = mount(
            <Tabs id="showalltabs" label="Subscribers">
                <Tab
                    id="active"
                    title="Active"
                >
                    Active subscribers
                </Tab>
                <Tab
                    id="unsubscribed"
                    title="Unsubscribed"
                >
                    Unsubscribed
                </Tab>
                <Tab
                    id="bounced"
                    title="Bounced"
                >
                    Bounced
                </Tab>
                <Tab
                    id="deleted"
                    title="Deleted"
                >
                    Deleted
                </Tab>
            </Tabs>
        );

        expect(wrapper.find('.cmds-tabs__tab').length).toEqual(4);
    });

    it('should show supplementary text', () => {
        const wrapper = mount(
            <Tabs label="Subscribers">
                <Tab
                    id="active"
                    supplementaryText="1,520,300"
                    title="Active"
                >
                    Active subscribers
                </Tab>
            </Tabs>
        );

        expect(wrapper.find('.cmds-tabs__supplementary').length).toEqual(1);
    });

    it('should show tab panel content', () => {
        const wrapper = mount(
            <Tabs id="showtabpanel" label="Subscribers">
                <Tab
                    id="active"
                    supplementaryText="1,520,300"
                    title="Active"
                >
                    Active subscribers
                </Tab>
            </Tabs>
        );

        expect(wrapper.find('.cmds-tabs__panel').length).toEqual(1);
    });
});
