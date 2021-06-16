import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import React from 'react';
import {Choice} from './Choice';
import {ChoiceGroup} from './ChoiceGroup';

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

        expect(container.querySelector('.cmds-choice-input[type="radio"]')).toBeTruthy();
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

    it('should accept list as its appearance', () => {
        const {container} = render(
            <form>
                <Choice appearance="list" id="songs_1" label="Island in the Sun 🌴" name="songs" type="checkbox" />
            </form>
        );

        expect(container.querySelector('.cmds-choice--list')).toBeTruthy();
    });

    it('should default to type radio', () => {
        const {container} = render(
            <form>
                <Choice appearance="list" id="songs_1" label="Island in the Sun 🌴" name="songs" type="radio" />
            </form>
        );

        expect(container.querySelector('.cmds-choice-input[type="radio"]')).toBeTruthy();
    });

    it('should render type as checkbox if set', () => {
        const {container} = render(
            <form>
                <Choice appearance="list" id="songs_1" label="Island in the Sun 🌴" name="songs" type="checkbox" />
            </form>
        );

        expect(container.querySelector('.cmds-choice-input[type="checkbox"]')).toBeTruthy();
    });

    it('should render styled checkbox in compact panel appearance if isCheckboxVisible is set', () => {
        const {container} = render(
            <form>
                <Choice
                    isCheckboxVisible={true}
                    appearance="compact-panel"
                    id="songs_1"
                    label="Island in the Sun 🌴"
                    name="songs"
                    type="checkbox"
                />
            </form>
        );

        expect(container.querySelector('.cmds-choice-styled-wrapper')).toBeTruthy();
        expect(container.querySelector('.cmds-choice-input.is-checkbox-visible')).toBeTruthy();
    });

    it('should not render styled checkbox if not compact panel appearance', () => {
        const {container} = render(
            <form>
                <Choice
                    isCheckboxVisible={true}
                    appearance="panel"
                    id="songs_1"
                    label="Island in the Sun 🌴"
                    name="songs"
                    type="checkbox"
                />
                <Choice
                    isCheckboxVisible={true}
                    id="songs_1"
                    label="Island in the Sun 🌴"
                    name="songs"
                    type="checkbox"
                />
            </form>
        );

        expect(container.querySelector('.cmds-choice-styled-wrapper')).toBeFalsy();
        expect(container.querySelector('.cmds-choice-input.is-checkbox-visible')).toBeFalsy();
    });

    it('should not accept blah as its appearance', () => {
        const {container} = render(
            <form>
                <Choice appearance="blah" id="songs_1" label="Island in the Sun 🌴" name="songs" type="radio" />
            </form>
        );

        expect(container.querySelector('.cmds-choice--blah')).toBeFalsy();
    });

    it('should default to none as its appearance', () => {
        const {container} = render(
            <form>
                <Choice id="songs_1" label="Island in the Sun 🌴" name="songs" type="radio" />
            </form>
        );

        expect(container.querySelector('.cmds-choice--none')).toBeTruthy();
    });

    it('should render the label', () => {
        const {container} = render(<Choice id="choice" label="This is a label" type="radio" />);

        expect(container.querySelector('.cmds-choice-label')).toBeTruthy();
        expect(container.querySelector('.cmds-choice-label').textContent).toContain('This is a label');
    });

    it('should visually hide the label in all appearances', () => {
        const {container} = render(
            <form>
                <Choice
                    id="songs_1"
                    label="Island in the Sun 🌴"
                    hideLabel={true} // cmds-choice-label visually hidden
                    name="songs"
                    type="checkbox"
                />
                <Choice
                    appearance="list"
                    id="songs_2"
                    label="Island in the Sun 🌴"
                    hideLabel={true} // cmds-choice-label visually hidden
                    name="songs"
                    type="checkbox"
                />
                <Choice
                    appearance="panel"
                    id="songs_3"
                    label="Island in the Sun 🌴"
                    hideLabel={true} // cmds-choice-heading visually hidden
                    name="songs"
                    type="checkbox"
                />
                <Choice
                    appearance="compact-panel"
                    id="songs_4"
                    label="Island in the Sun 🌴"
                    hideLabel={true} // cmds-choice-heading visually hidden
                    name="songs"
                    type="checkbox"
                />
                <Choice
                    appearance="panel"
                    id="songs_5"
                    heading="Weezer"
                    label="Island in the Sun 🌴"
                    hideLabel={true} // cmds-choice-description visually hidden
                    name="songs"
                    type="checkbox"
                />
                <Choice
                    appearance="compact-panel"
                    id="songs_6"
                    heading="Weezer"
                    label="Island in the Sun 🌴"
                    hideLabel={true} // cmds-choice-description visually hidden
                    name="songs"
                    type="checkbox"
                />
            </form>
        );

        expect(container.querySelectorAll('.cmds-choice-label.cmds-g-visuallyhidden').length).toEqual(2);
        expect(container.querySelectorAll('.cmds-choice-heading.cmds-g-visuallyhidden').length).toEqual(2);
        expect(container.querySelectorAll('.cmds-choice-description.cmds-g-visuallyhidden').length).toEqual(2);
    });

    it('should render the styled radio', () => {
        const {container} = render(<Choice id="choice" label="This is a label" type="radio" />);

        expect(container.querySelector('.cmds-choice-styled--radio')).toBeTruthy();
    });

    it('should render the styled checkbox', () => {
        const {container} = render(<Choice id="choice" label="This is a label" type="checkbox" />);

        expect(container.querySelector('.cmds-choice-styled--checkbox')).toBeTruthy();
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

    it('should render indeterminate', () => {
        const {container} = render(
            <form>
                <Choice id="songs_1" label="Island in the Sun 🌴" name="songs" type="radio" isIndeterminate={true} />
            </form>
        );

        expect(container.querySelector('.is-indeterminate')).toBeTruthy();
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

describe('ChoiceGroup', () => {
    it('should render', () => {
        const {container} = render(
            <ChoiceGroup id="test-1-tip">
                <Choice type="checkbox" id="child1" label="food" defaultChecked={true} />
                <Choice type="checkbox" id="child2" label="drinks" defaultChecked={true} />
                <Choice type="checkbox" id="child3" label="dessert" />
                <Choice type="checkbox" id="child4" label="food" defaultChecked={true} />
                <Choice type="checkbox" id="child5" label="drinks" defaultChecked={true} />
                <Choice type="checkbox" id="child6" label="dessert" />
            </ChoiceGroup>
        );

        expect(container).toMatchSnapshot();
    });

    it('should render `ul` with items when ChoiceGroup is used', () => {
        const {container} = render(
            <ChoiceGroup id="parent" label="food selection">
                <Choice type="checkbox" id="child1" label="food" />
                <Choice type="checkbox" id="child2" label="drinks" />
                <Choice type="checkbox" id="child3" label="dessert" defaultChecked={true} />
            </ChoiceGroup>
        );

        expect(container.querySelector('.cmds-choice-group-list')).toBeTruthy();
    });

    it('should render indeterminate checkbox', () => {
        const {container} = render(
            <ChoiceGroup id="parent" label="food selection">
                <Choice type="checkbox" id="child1" label="food" />
                <Choice type="checkbox" id="child2" label="drinks" />
                <Choice type="checkbox" id="child3" label="dessert" defaultChecked={true} />
            </ChoiceGroup>
        );

        expect(container.querySelector('.is-indeterminate')).toBeTruthy();
    });
});
