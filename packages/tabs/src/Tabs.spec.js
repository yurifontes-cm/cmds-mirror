import {render, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import userEvent from '@testing-library/user-event';
import React from 'react';
import {Tabs} from './Tabs';
import {Tab} from './Tab';

describe('Tabs', () => {

    it('should render with a correct qa hook', () => {
        const {container} = render(
            <Tabs id="testymctest" label="Subscribers">
                <Tab
                    id="active"
                    supplementaryText="1,520,300"
                    title="Active"
                >
                    Active subscribers
                </Tab>
            </Tabs>
        );

        expect(container.querySelectorAll('.qa-tabs-testymctest').length).toEqual(1);
    });

    it('should call onSelect when a tab is clicked', () => {

        const onSelectMock = jest.fn();

        const {container} = render(
            <Tabs id="testymctest2" label="Subscribers" onSelect={onSelectMock}>
                <Tab
                    id="active"
                    title="Active"
                >
                    Active subscribers
                </Tab>
                <Tab
                    id="notactive"
                    title="NotActive"
                >
                    Not active subscribers
                </Tab>
                <Tab
                    id="mildlyactive"
                    title="MildlyActive"
                >
                    Mildly active subscribers
                </Tab>
            </Tabs>
        );

        const tab1 = container.querySelector('.qa-tab-active');
        const tab2 = container.querySelector('.qa-tab-notactive');
        const tab3 = container.querySelector('.qa-tab-mildlyactive');

        expect(tab1).toBeInTheDocument();
        expect(tab2).toBeInTheDocument();
        expect(tab3).toBeInTheDocument();

        userEvent.click(tab2);

        expect(onSelectMock).toHaveBeenCalled();
        expect(onSelectMock).toHaveBeenCalledTimes(1);
    });

    it('should render a bright appearance', () => {
        const {container} = render(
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

        expect(container.querySelectorAll('.cmds-tabs--appearance-bright').length).toEqual(1);
    });

    it('should render a lozenge appearance', () => {
        const {container} = render(
            <Tabs id="appearance-lozenge" label="Subscribers" appearance="lozenge">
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

        expect(container.querySelectorAll('.cmds-tabs--appearance-lozenge').length).toEqual(1);
    });

    it('should hide the radio input', () => {
        const {container} = render(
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

        expect(container.querySelectorAll('.cmds-tabs__input.cmds-g-visuallyhidden').length).toEqual(4);
    });

    it('should show all tabs', () => {
        const {container} = render(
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

        expect(container.querySelectorAll('.cmds-tabs__tab').length).toEqual(4);
    });

    it('should show supplementary text', () => {
        const {container} = render(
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

        expect(container.querySelectorAll('.cmds-tabs__supplementary').length).toEqual(1);
    });

    it('should show tab panel content', () => {
        const {container} = render(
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

        expect(container.querySelectorAll('.cmds-tabs__panel').length).toEqual(1);
    });

    it('should render no top spacing', () => {
        const {container} = render(
            <Tabs id="showtabpanel" label="Subscribers">
                <Tab
                    id="active"
                    supplementaryText="1,520,300"
                    title="Active"
                    topSpacing="none"
                >
                    Active subscribers
                </Tab>
            </Tabs>
        );

        expect(container.querySelectorAll('.cmds-tabs__panel').length).toEqual(1);
        expect(container.querySelectorAll('.cmds-tabs__panel--top-spacing-none').length).toEqual(1);
    });
});
