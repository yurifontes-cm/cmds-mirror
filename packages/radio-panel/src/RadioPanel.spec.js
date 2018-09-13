import {mount, shallow} from 'enzyme';
import React from 'react';
import {RadioPanel} from './RadioPanel';

describe('RadioPanel', () => {
    it('should render', () => {
        const wrapper = mount(<RadioPanel description="This is a description"
            groupName="story"
            heading="Heading here"
            id="choice" />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should have extensible classes', () => {
        const wrapper = shallow(
            <RadioPanel className="bob"
                description="This is a description"
                groupName="story"
                heading="Heading here"
                id="choice" />
        );

        expect(wrapper.find('.bob').length).toEqual(1);
    });

    it('should accept the appearance type compact', () => {
        const wrapper = shallow(
            <RadioPanel
                appearance="compact"
                className="bob"
                description="This is a description"
                groupName="story"
                heading="Heading here"
                id="choice"
            />
        );

        expect(wrapper.find('.cmds-radio-panel--compact').length).toEqual(1);
    });

    it('should accept the appearance type none', () => {
        const wrapper = shallow(
            <RadioPanel
                appearance="none"
                className="bob"
                description="This is a description"
                groupName="story"
                heading="Heading here"
                id="choice"
            />
        );

        expect(wrapper.find('.cmds-radio-panel--none').length).toEqual(1);
    });

    it('should only accept appearance types we have predefined', () => {
        const wrapper = shallow(
            <RadioPanel appearance="clown"
                description="This is a description"
                groupName="story"
                heading="Heading here"
                id="choice" />
        );

        expect(wrapper.find('.cmds-radio-panel--clown').length).toEqual(0);
    });

    it('should set the name based on the groupName', () => {
        const wrapper = shallow(
            <RadioPanel appearance="clown"
                description="This is a description"
                groupName="story"
                heading="Heading here"
                id="choice" />
        );

        expect(wrapper.find('input[name="story"]').length).toEqual(1);
    });

    it('should accept checked', () => {
        const wrapper = mount(
            <form>
                <RadioPanel
                    checked={true}
                    description="This is a description"
                    groupName="story"
                    heading="Heading here"
                    id="choice-one"
                />
                <RadioPanel
                    description="This is a description"
                    groupName="story"
                    heading="Heading here"
                    id="choice-two"
                />
            </form>
        );

        expect(wrapper.find('.qa-input-choice-one').props().checked).toEqual(true);
        expect(wrapper.find('.qa-input-choice-two').props().checked).toEqual(false);

    });

    it('should accept heading and description', () => {
        const wrapper = shallow(
            <RadioPanel appearance="none"
                description="This is a description"
                groupName="story"
                heading="Heading here"
                id="choice" />
        );

        expect(wrapper.find('.cmds-radio-panel__heading').text()).toEqual('Heading here');
        expect(wrapper.find('.cmds-radio-panel__description').text()).toEqual('This is a description');

    });

    it('should set a qa hook by default based on the id', () => {
        const wrapper = shallow(
            <RadioPanel appearance="none"
                description="This is a description"
                groupName="story"
                heading="Heading here"
                id="choice" />
        );

        expect(wrapper.find('.qa-input-choice').length).toEqual(1);
    });

    it('should have render appearance none by default', () => {
        const wrapper = shallow(
            <RadioPanel
                description="This is a description"
                groupName="story"
                heading="Heading here"
                id="choice" />
        );

        expect(wrapper.find('.cmds-radio-panel--none').length).toEqual(1);
    });
});
