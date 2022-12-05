import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import React from 'react';
import {Checkbox} from './Checkbox';

describe('Checkbox', () => {
    it('should have the correct qa hook', () => {
        const {container} = render(
            <form>
                <Checkbox id="songs_1" label="Island in the Sun 🌴" name="songs" />
            </form>
        );

        expect(container.querySelector('.qa-checkbox-label-songs_1')).toBeTruthy();
        expect(container.querySelector('.qa-input-songs_1')).toBeTruthy();
    });

    it('should accept the disabled attribute', () => {
        const {container} = render(
            <form>
                <Checkbox disabled={true} id="songs_1" label="Island in the Sun 🌴" name="songs" />
                <Checkbox id="songs_2" label="Video Killed the Radio Star 📼" name="songs" />
            </form>
        );

        expect(container.querySelector('.qa-input-songs_1[disabled]')).toBeTruthy();
        expect(container.querySelector('.qa-input-songs_2[disabled]')).toBeFalsy();
    });

    it('should accept the checked attribute', () => {
        const {container} = render(
            <form>
                <Checkbox onChange={() => {}} checked={true} id="songs_1" label="Island in the Sun 🌴" name="songs" />
            </form>
        );

        expect(container.querySelector('.qa-input-songs_1[checked]')).toBeTruthy();
    });

    it('should not render checked if it is not set', () => {
        const {container} = render(
            <form>
                <Checkbox id="songs_1" label="Island in the Sun 🌴" name="songs" />
                <Checkbox id="songs_2" label="Video Killed the Radio Star 📼" name="songs" />
            </form>
        );

        expect(container.querySelector('.qa-input-songs_1')).toBeTruthy();
        expect(container.querySelector('.qa-input-songs_2[checked]')).toBeFalsy();
    });

    it('should render a group of radio buttons with a pre-selected option', () => {
        const {container} = render(
            <form>
                <Checkbox id="songs_1" label="Island in the Sun 🌴" name="songs-pre-selected" />
                <Checkbox
                    defaultChecked={true}
                    id="songs_2"
                    label="Video Killed the Radio Star 📼"
                    name="songs-pre-selected"
                />
                <Checkbox id="songs_3" label="Lightning Crashes 🌩" name="songs-pre-selected" />
                <Checkbox id="songs_4" label="The Ballad of John and Yoko 🎶" name="songs-pre-selected" />
            </form>
        );

        expect(container.querySelector('.qa-input-songs_2[checked]')).toBeTruthy();
    });

    it('should render indeterminate', () => {
        const {container} = render(
            <form>
                <Checkbox id="songs_1" label="Island in the Sun 🌴" name="songs" isIndeterminate={true} />
            </form>
        );

        expect(container.querySelector('.is-indeterminate')).toBeTruthy();
    });
});
