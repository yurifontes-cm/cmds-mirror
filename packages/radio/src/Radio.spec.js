import expect from 'expect';
import {mount, shallow} from 'enzyme';
import React from 'react';
import { Radio } from './Radio';

/**
 * TESTS
 * it should have extensible class
 * it should accept checked
 * it should accept disabled
 * it should set the error message, only if invalid
 * it shouldn't show the error message if its valid
 * it should render the label
 * it should use required
 * it should accept the name prop
 * 
 */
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

        expect(wrapper).toMatchSnapshot();
    });
});
