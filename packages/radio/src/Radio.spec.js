import expect from 'expect';
import {mount, shallow} from 'enzyme';
import React from 'react';
import { Radio } from './Radio';

describe('Radio', () => {
    it('should render', () => {
        const wrapper = mount(
            <Radio
                id="choice"
                label="Video Killed the Radio Star 📼"
            />
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should accept the name prop', () => {
        const wrapper = mount(
            <form>
                <Radio
                    disabled={true}
                    id="songs_1"
                    label="Island in the Sun 🌴"
                    name="songs"
                />
                <Radio
                    id="songs_2"
                    label="Video Killed the Radio Star 📼"
                    name="songs"
                />
            </form>
        );

        expect(wrapper.find('input[name="songs"]').length).toEqual(2);
    });

    it('should show the error message only if it is invalid', () => {
        const wrapper = mount(
            <Radio
                id="choice"
                label="Video Killed the Radio Star 📼"
                errorMessage="its an error!"
            />
        );

        const invalidWrapper = mount(
            <Radio
                id="choice"
                label="Video Killed the Radio Star 📼"
                errorMessage="its an error!"
                isInvalid={true}
            />
        );
        expect(wrapper.find('.cmds-radio-help-text--error').length).toEqual(0);
        expect(invalidWrapper.find('.cmds-radio-help-text--error').length).toEqual(1);
        expect(invalidWrapper.find('.cmds-radio-help-text--error').text()).toEqual('its an error!');


        
    });

    it('should render the description', () => {
        const wrapper = mount(
            <Radio
                id="choice"
                label="Video Killed the Radio Star 📼"
                description="its a description"
            />
        );

        expect(wrapper.find('.cmds-radio-help-text').length).toEqual(1);
        expect(wrapper.find('.cmds-radio-help-text').text()).toEqual('its a description');
    });

    it('should accept the disabled attribute', () => {
        const wrapper = mount(
            <form>
                <Radio
                    disabled={true}
                    id="songs_1"
                    label="Island in the Sun 🌴"
                    name="songs"
                />
                <Radio
                    id="songs_2"
                    label="Video Killed the Radio Star 📼"
                    name="songs"
                />
            </form>
        );

        expect(wrapper.find('.qa-input-songs_1').props().disabled).toEqual(true);
        expect(wrapper.find('.qa-input-songs_2').props().disabled).toEqual(undefined);
    });

    it('should accept the checked attribute', () => {
        const wrapper = mount(
            <form>
                <Radio
                    checked={true}
                    id="songs_1"
                    label="Island in the Sun 🌴"
                    name="songs"
                />
                <Radio
                    id="songs_2"
                    label="Video Killed the Radio Star 📼"
                    name="songs"
                />
            </form>
        );

        expect(wrapper.find('.qa-input-songs_1').props().checked).toEqual(true);
    });

    it('should not render checked if it is not set', () => {
        const wrapper = mount(
            <form>
                <Radio
                    id="songs_1"
                    label="Island in the Sun 🌴"
                    name="songs"
                />
                <Radio
                    id="songs_2"
                    label="Video Killed the Radio Star 📼"
                    name="songs"
                />
            </form>
        );

        expect(wrapper.find('.qa-input-songs_1').props().checked).toEqual(undefined);
        expect(wrapper.find('.qa-input-songs_2').props().checked).toEqual(undefined);
    });


    it('should have an extensible class', () => {
        const wrapper = shallow(
            <Radio
                id="blah"
                label="yep"
                className="bob"
            />
        );

        expect(wrapper.find('.bob').length).toEqual(1);
    });

    it('should render a group of radio buttons', () => {
        const wrapper = mount(
            <form>
                <Radio
                    id="songs_1"
                    label="Island in the Sun 🌴"
                    name="songs"
                />
                <Radio
                    id="songs_2"
                    label="Video Killed the Radio Star 📼"
                    name="songs"
                />
                <Radio
                    id="songs_3"
                    label="Lightning Crashes 🌩"
                    name="songs"
                />
                <Radio
                    id="songs_4"
                    label="The Ballad of John and Yoko 🎶"
                    name="songs"
                />
            </form>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should render a group of radio buttons with a pre-selected option', () => {
        const wrapper = mount(
            <form>
                <Radio
                    id="songs_1"
                    label="Island in the Sun 🌴"
                    name="songs-pre-selected"
                />
                <Radio
                    defaultChecked={true}
                    id="songs_2"
                    label="Video Killed the Radio Star 📼"
                    name="songs-pre-selected"
                />
                <Radio
                    id="songs_3"
                    label="Lightning Crashes 🌩"
                    name="songs-pre-selected"
                />
                <Radio
                    id="songs_4"
                    label="The Ballad of John and Yoko 🎶"
                    name="songs-pre-selected"
                />
            </form>
        );

        expect(wrapper.find('.qa-input-songs_2').props().defaultChecked).toEqual(true)

    });
});
