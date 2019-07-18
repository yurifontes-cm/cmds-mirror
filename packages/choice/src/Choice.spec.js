import {mount, shallow} from 'enzyme';
import React from 'react';
import {Choice} from './Choice';

describe('Choice', () => {
    it('should render a group of radio buttons', () => {
        const wrapper = mount(
            <form>
                <Choice
                    id="songs_1"
                    label="Island in the Sun 🌴"
                    name="songs"
                    type="radio"
                />
                <Choice
                    id="songs_2"
                    label="Video Killed the Radio Star 📼"
                    name="songs"
                    type="radio"
                />
                <Choice
                    id="songs_3"
                    label="Lightning Crashes 🌩"
                    name="songs"
                    type="radio"
                />
                <Choice
                    id="songs_4"
                    label="The Ballad of John and Yoko 🎶"
                    name="songs"
                    type="radio"
                />
            </form>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should accept the name prop', () => {
        const wrapper = mount(
            <form>
                <Choice
                    disabled={true}
                    id="songs_1"
                    label="Island in the Sun 🌴"
                    name="songs"
                    type="radio"
                />
                <Choice
                    id="songs_2"
                    label="Video Killed the Radio Star 📼"
                    name="songs"
                    type="radio"
                />
            </form>
        );

        expect(wrapper.find('input[name="songs"]').length).toEqual(2);
    });

    it('should render radio as its type', () => {
        const wrapper = mount(
            <form>
                <Choice
                    id="songs_1"
                    label="Island in the Sun 🌴"
                    name="songs"
                    type="radio"
                />
            </form>
        );

        expect(wrapper.find('.cmds-choice-radio-input').props().type).toEqual('radio');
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

        expect(wrapper.find('.cmds-choice-radio--compact-panel').length).toEqual(1);
    });

    it('should not accept blah as its appearance', () => {
        const wrapper = mount(
            <form>
                <Choice
                    appearance="blah"
                    id="songs_1"
                    label="Island in the Sun 🌴"
                    name="songs"
                    type="radio"
                />
            </form>
        );

        expect(wrapper.find('.cmds-choice-radio--blah').length).toEqual(0);
    });

    it('should default to none as its appearance', () => {
        const wrapper = mount(
            <form>
                <Choice
                    id="songs_1"
                    label="Island in the Sun 🌴"
                    name="songs"
                    type="radio"
                />
            </form>
        );

        expect(wrapper.find('.cmds-choice-radio--none').length).toEqual(1);
    });

    it('should render the label', () => {
        const wrapper = mount(
            <Choice
                id="choice"
                label="This is a label"
                type="radio"
            />
        );

        expect(wrapper.find('.cmds-choice-radio-label').length).toEqual(1);
        expect(wrapper.find('.cmds-choice-radio-label').text()).toEqual('This is a label');
    });

    it('should accept the disabled attribute', () => {
        const wrapper = mount(
            <form>
                <Choice
                    disabled={true}
                    id="songs_1"
                    label="Island in the Sun 🌴"
                    name="songs"
                    type="radio"
                />
                <Choice
                    id="songs_2"
                    label="Video Killed the Radio Star 📼"
                    name="songs"
                    type="radio"
                />
            </form>
        );

        expect(wrapper.find('.qa-input-songs_1').props().disabled).toEqual(true);
        expect(wrapper.find('.qa-input-songs_2').props().disabled).toEqual(false);
    });

    it('should accept the checked attribute', () => {
        const wrapper = mount(
            <form>
                <Choice
                    checked={true}
                    id="songs_1"
                    label="Island in the Sun 🌴"
                    name="songs"
                    type="radio"
                />
            </form>
        );

        expect(wrapper.find('.qa-input-songs_1').props().checked).toEqual(true);
    });

    it('should not render checked if it is not set', () => {
        const wrapper = mount(
            <form>
                <Choice
                    id="songs_1"
                    label="Island in the Sun 🌴"
                    name="songs"
                    type="radio"
                />
                <Choice
                    id="songs_2"
                    label="Video Killed the Radio Star 📼"
                    name="songs"
                    type="radio"
                />
            </form>
        );

        expect(wrapper.find('.qa-input-songs_1').props().checked).toEqual(undefined);
        expect(wrapper.find('.qa-input-songs_2').props().checked).toEqual(undefined);
    });

    it('should render a group of radio buttons with a pre-selected option', () => {
        const wrapper = mount(
            <form>
                <Choice
                    id="songs_1"
                    label="Island in the Sun 🌴"
                    name="songs-pre-selected"
                    type="radio"
                />
                <Choice
                    defaultChecked={true}
                    id="songs_2"
                    label="Video Killed the Radio Star 📼"
                    name="songs-pre-selected"
                    type="radio"
                />
                <Choice
                    id="songs_3"
                    label="Lightning Crashes 🌩"
                    name="songs-pre-selected"
                    type="radio"
                />
                <Choice
                    id="songs_4"
                    label="The Ballad of John and Yoko 🎶"
                    name="songs-pre-selected"
                    type="radio"
                />
            </form>
        );

        expect(wrapper.find('.qa-input-songs_2').props().defaultChecked).toEqual(true)
    });
});
