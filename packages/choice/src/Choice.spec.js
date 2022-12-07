import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import React from 'react';
import {Choice} from './Choice';

describe('Choice', () => {
    it('should have the correct qa hook', () => {
        const {container} = render(
            <form>
                <Choice id="songs_1" label="Island in the Sun 🌴" name="songs" type="radio" />
            </form>
        );

        expect(container.querySelector('.qa-choice-label-songs_1')).toBeTruthy();
        expect(container.querySelector('.qa-input-songs_1')).toBeTruthy();
    });

    it('should render a group of radio buttons', () => {
        const {container} = render(
            <form>
                <Choice id="songs_1" label="Island in the Sun 🌴" name="songs" type="radio" />
                <Choice id="songs_2" label="Video Killed the Radio Star 📼" name="songs" type="radio" />
                <Choice id="songs_3" label="Lightning Crashes 🌩" name="songs" type="radio" />
                <Choice id="songs_4" label="The Ballad of John and Yoko 🎶" name="songs" type="radio" />
            </form>
        );

        expect(container).toMatchSnapshot();
    });

    it('should accept the name prop', () => {
        const {container} = render(
            <form>
                <Choice disabled={true} id="songs_1" label="Island in the Sun 🌴" name="songs" type="radio" />
                <Choice id="songs_2" label="Video Killed the Radio Star 📼" name="songs" type="radio" />
            </form>
        );

        expect(container.querySelectorAll('input[name="songs"]').length).toEqual(2);
    });

    it('should render radio as its type', () => {
        const {container} = render(
            <form>
                <Choice id="songs_1" label="Island in the Sun 🌴" name="songs" type="radio" />
            </form>
        );

        expect(container.querySelector('input[type="radio"]')).toBeTruthy();
    });

    it('should accept compact-panel as its appearance', () => {
        const {container} = render(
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

        expect(container.querySelector('.cmds-choice--compact-panel')).toBeTruthy();
    });



    it('should default to type radio', () => {
        const {container} = render(
            <form>
                <Choice appearance="list" id="songs_1" label="Island in the Sun 🌴" name="songs" type="radio" />
            </form>
        );

        expect(container.querySelector('input[type="radio"]')).toBeTruthy();
    });

    it('should render type as checkbox if set', () => {
        const {container} = render(
            <form>
                <Choice appearance="list" id="songs_1" label="Island in the Sun 🌴" name="songs" type="checkbox" />
            </form>
        );

        expect(container.querySelector('input[type="checkbox"]')).toBeTruthy();
    });


    it('should not accept blah as its appearance', () => {
        const {container} = render(
            <form>
                <Choice appearance="blah" id="songs_1" label="Island in the Sun 🌴" name="songs" type="radio" />
            </form>
        );

        expect(container.querySelector('.cmds-choice--blah')).toBeFalsy();
    });

    it('should accept the disabled attribute', () => {
        const {container} = render(
            <form>
                <Choice disabled={true} id="songs_1" label="Island in the Sun 🌴" name="songs" type="radio" />
                <Choice id="songs_2" label="Video Killed the Radio Star 📼" name="songs" type="radio" />
            </form>
        );

        expect(container.querySelector('.qa-input-songs_1[disabled]')).toBeTruthy();
        expect(container.querySelector('.qa-input-songs_2[disabled]')).toBeFalsy();
    });

    it('should accept the checked attribute', () => {
        const {container} = render(
            <form>
                <Choice onChange={() => {}} checked={true} id="songs_1" label="Island in the Sun 🌴" name="songs" type="radio" />
            </form>
        );

        expect(container.querySelector('.qa-input-songs_1[checked]')).toBeTruthy();
    });

    it('should not render checked if it is not set', () => {
        const {container} = render(
            <form>
                <Choice id="songs_1" label="Island in the Sun 🌴" name="songs" type="radio" />
                <Choice id="songs_2" label="Video Killed the Radio Star 📼" name="songs" type="radio" />
            </form>
        );

        expect(container.querySelector('.qa-input-songs_1')).toBeTruthy();
        expect(container.querySelector('.qa-input-songs_2[checked]')).toBeFalsy();
    });

    it('should render a group of radio buttons with a pre-selected option', () => {
        const {container} = render(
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

        expect(container.querySelector('.qa-input-songs_2[checked]')).toBeTruthy();
    });

});

describe('Choice panel', () => {
    it('should render with aria label', () => {
        const {container} = render(
            <Choice
                appearance="base-panel"
                ariaLabel="Reuse"
                type="radio"
                disabled={false}
                label={
                    <div className="c-design-email-options__label">
                        <div className="c-design-email-options__icon" />
                        <h2 className="c-design-email-options__title">Reuse</h2>
                        <p className="c-design-email-options__description cmds-font-size--small">
                            Perfect for saving time if this email is similar to a previous one.
                        </p>
                    </div>
                }
                name="radio-panel"
                id={'radio-1'}
            />
        );

        expect(container).toMatchSnapshot();
    });
});
