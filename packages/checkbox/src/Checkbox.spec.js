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

        expect(container.querySelector('.qa-solar-checkbox-input-songs_1')).toBeTruthy();
        expect(container.querySelector('.qa-solar-checkbox-label-songs_1')).toBeTruthy();
    });

    it('should accept the disabled attribute', () => {
        const {container} = render(
            <form>
                <Checkbox disabled={true} id="songs_1" label="Island in the Sun 🌴" name="songs" />
                <Checkbox id="songs_2" label="Video Killed the Radio Star 📼" name="songs" />
            </form>
        );

        expect(container.querySelector('input[disabled]')).toBeTruthy();
    });

    it('should accept the checked attribute', () => {
        const {container} = render(
            <form>
                <Checkbox onChange={() => {}} checked={true} id="songs_1" label="Island in the Sun 🌴" name="songs" />
            </form>
        );

        expect(container.querySelector('input[checked]')).toBeTruthy();
    });


    it('should render indeterminate', () => {
        const {container} = render(
            <form>
                <Checkbox id="songs_1" label="Island in the Sun 🌴" name="songs" isIndeterminate={true} />
            </form>
        );

        expect(container.querySelector('.cmds-checkbox--is-indeterminate')).toBeTruthy();
    });
});
