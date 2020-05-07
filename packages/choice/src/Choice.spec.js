import {mount, shallow, render} from 'enzyme';
import React from 'react';
import {Choice} from './Choice';
import {ChoiceGroup} from './ChoiceGroup';

describe('Choice', () => {
    it('should have the correct qa hook', () => {
        const wrapper = render(
            <form>
                <Choice id="songs_1" label="Island in the Sun 🌴" name="songs" type="radio" />
            </form>
        );

        expect(wrapper.find('.qa-choice-label-songs_1').length).toEqual(1);
        expect(wrapper.find('.qa-input-songs_1').length).toEqual(1);
    });

    it('should render a group of radio buttons', () => {
        const wrapper = mount(
            <form>
                <Choice id="songs_1" label="Island in the Sun 🌴" name="songs" type="radio" />
                <Choice id="songs_2" label="Video Killed the Radio Star 📼" name="songs" type="radio" />
                <Choice id="songs_3" label="Lightning Crashes 🌩" name="songs" type="radio" />
                <Choice id="songs_4" label="The Ballad of John and Yoko 🎶" name="songs" type="radio" />
            </form>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should accept the name prop', () => {
        const wrapper = mount(
            <form>
                <Choice disabled={true} id="songs_1" label="Island in the Sun 🌴" name="songs" type="radio" />
                <Choice id="songs_2" label="Video Killed the Radio Star 📼" name="songs" type="radio" />
            </form>
        );

        expect(wrapper.find('input[name="songs"]').length).toEqual(2);
    });

    it('should render radio as its type', () => {
        const wrapper = mount(
            <form>
                <Choice id="songs_1" label="Island in the Sun 🌴" name="songs" type="radio" />
            </form>
        );

        expect(wrapper.find('.cmds-choice-input').props().type).toEqual('radio');
    });

    it('should accept compact-panel as its appearance', () => {
        const wrapper = mount(
            <form>
                <Choice
                    appearance="compact-panel"
                    id="songs_1"
                    label="Island in the Sun 🌴"
                    name="songs"
                    type="radio"
                />
            </form>
        );

        expect(wrapper.find('.cmds-choice--compact-panel').length).toEqual(1);
    });

    it('should accept list as its appearance', () => {
        const wrapper = mount(
            <form>
                <Choice appearance="list" id="songs_1" label="Island in the Sun 🌴" name="songs" type="checkbox" />
            </form>
        );

        expect(wrapper.find('.cmds-choice--list').length).toEqual(1);
    });

    it('should default to type radio', () => {
        const wrapper = mount(
            <form>
                <Choice appearance="list" id="songs_1" label="Island in the Sun 🌴" name="songs" type="radio" />
            </form>
        );

        expect(wrapper.find('.cmds-choice-input').props().type).toEqual('radio');
    });

    it('should render type as checkbox if set', () => {
        const wrapper = mount(
            <form>
                <Choice appearance="list" id="songs_1" label="Island in the Sun 🌴" name="songs" type="checkbox" />
            </form>
        );

        expect(wrapper.find('.cmds-choice-input').props().type).toEqual('checkbox');
    });

    it('should render styled checkbox in compact panel appearance if isCheckboxVisible is set', () => {
        const wrapper = mount(
            <form>
                <Choice isCheckboxVisible={true} appearance="compact-panel" id="songs_1" label="Island in the Sun 🌴" name="songs" type="checkbox" />
            </form>
        );

        expect(wrapper.find('.cmds-choice-styled-wrapper').length).toEqual(1);
        expect(wrapper.find('.cmds-choice-input.is-checkbox-visible').length).toEqual(1);
    });

    it('should not render styled checkbox if not compact panel appearance', () => {
        const wrapper = mount(
            <form>
                <Choice isCheckboxVisible={true} appearance="panel" id="songs_1" label="Island in the Sun 🌴" name="songs" type="checkbox" />
                <Choice isCheckboxVisible={true} id="songs_1" label="Island in the Sun 🌴" name="songs" type="checkbox" />
            </form>
        );

        expect(wrapper.find('.cmds-choice-styled-wrapper').length).toEqual(0);
        expect(wrapper.find('.cmds-choice-input.is-checkbox-visible').length).toEqual(0);
    });

    it('should not accept blah as its appearance', () => {
        const wrapper = mount(
            <form>
                <Choice appearance="blah" id="songs_1" label="Island in the Sun 🌴" name="songs" type="radio" />
            </form>
        );

        expect(wrapper.find('.cmds-choice--blah').length).toEqual(0);
    });

    it('should default to none as its appearance', () => {
        const wrapper = mount(
            <form>
                <Choice id="songs_1" label="Island in the Sun 🌴" name="songs" type="radio" />
            </form>
        );

        expect(wrapper.find('.cmds-choice--none').length).toEqual(1);
    });

    it('should render the label', () => {
        const wrapper = mount(<Choice id="choice" label="This is a label" type="radio" />);

        expect(wrapper.find('.cmds-choice-label').length).toEqual(1);
        expect(wrapper.find('.cmds-choice-label').text()).toEqual('This is a label');
    });

    it('should render the styled radio', () => {
        const wrapper = mount(<Choice id="choice" label="This is a label" type="radio" />);

        expect(wrapper.find('.cmds-choice-styled--radio').length).toEqual(1);
    });

    it('should render the styled checkbox', () => {
        const wrapper = mount(<Choice id="choice" label="This is a label" type="checkbox" />);

        expect(wrapper.find('.cmds-choice-styled--checkbox').length).toEqual(1);
    });

    it('should accept the disabled attribute', () => {
        const wrapper = mount(
            <form>
                <Choice disabled={true} id="songs_1" label="Island in the Sun 🌴" name="songs" type="radio" />
                <Choice id="songs_2" label="Video Killed the Radio Star 📼" name="songs" type="radio" />
            </form>
        );

        expect(wrapper.find('.qa-input-songs_1').props().disabled).toEqual(true);
        expect(wrapper.find('.qa-input-songs_2').props().disabled).toEqual(false);
    });

    it('should accept the checked attribute', () => {
        const wrapper = mount(
            <form>
                <Choice checked={true} id="songs_1" label="Island in the Sun 🌴" name="songs" type="radio" />
            </form>
        );

        expect(wrapper.find('.qa-input-songs_1').props().checked).toEqual(true);
    });

    it('should not render checked if it is not set', () => {
        const wrapper = mount(
            <form>
                <Choice id="songs_1" label="Island in the Sun 🌴" name="songs" type="radio" />
                <Choice id="songs_2" label="Video Killed the Radio Star 📼" name="songs" type="radio" />
            </form>
        );

        expect(wrapper.find('.qa-input-songs_1').props().checked).toEqual(undefined);
        expect(wrapper.find('.qa-input-songs_2').props().checked).toEqual(undefined);
    });

    it('should render a group of radio buttons with a pre-selected option', () => {
        const wrapper = mount(
            <form>
                <Choice id="songs_1" label="Island in the Sun 🌴" name="songs-pre-selected" type="radio" />
                <Choice
                    defaultChecked={true}
                    id="songs_2"
                    label="Video Killed the Radio Star 📼"
                    name="songs-pre-selected"
                    type="radio"
                />
                <Choice id="songs_3" label="Lightning Crashes 🌩" name="songs-pre-selected" type="radio" />
                <Choice id="songs_4" label="The Ballad of John and Yoko 🎶" name="songs-pre-selected" type="radio" />
            </form>
        );

        expect(wrapper.find('.qa-input-songs_2').props().defaultChecked).toEqual(true);
    });

    it('should render indeterminate', () => {
        const wrapper = render(
            <form>
                <Choice id="songs_1" label="Island in the Sun 🌴" name="songs" type="radio" isIndeterminate={true} />
            </form>
        );

        expect(wrapper.find('.is-indeterminate').length).toEqual(1);
    });
});

describe('ChoiceGroup', () => {
    it('should render', () => {
        const wrapper = mount(
            <ChoiceGroup id="test-1-tip">
                <Choice type="checkbox" id="child1" label="food" defaultChecked={true} />
                <Choice type="checkbox" id="child2" label="drinks" defaultChecked={true} />
                <Choice type="checkbox" id="child3" label="dessert" />
                <Choice type="checkbox" id="child4" label="food" defaultChecked={true} />
                <Choice type="checkbox" id="child5" label="drinks" defaultChecked={true} />
                <Choice type="checkbox" id="child6" label="dessert" />
            </ChoiceGroup>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should render `ul` with items when ChoiceGroup is used', () => {
        const wrapper = mount(
            <ChoiceGroup id="parent" label="food selection">
                <Choice type="checkbox" id="child1" label="food" />
                <Choice type="checkbox" id="child2" label="drinks" />
                <Choice type="checkbox" id="child3" label="dessert" defaultChecked={true} />
            </ChoiceGroup>
        );

        expect(wrapper.find('.cmds-choice-group-list').length).toEqual(1);
    });

    it('should render indeterminate checkbox', () => {
        const wrapper = mount(
            <ChoiceGroup id="parent" label="food selection">
                <Choice type="checkbox" id="child1" label="food" />
                <Choice type="checkbox" id="child2" label="drinks" />
                <Choice type="checkbox" id="child3" label="dessert" defaultChecked={true} />
            </ChoiceGroup>
        );

        expect(wrapper.find('.is-indeterminate').length).toEqual(1);
    });
});
