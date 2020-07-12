import {render, fireEvent} from '@testing-library/react';
import React, {useRef, useState} from 'react';
import {Input} from './Input';
import {Button} from '@cmds/button';
import {SearchIcon} from '@cmds/icon';

describe('Input', () => {
    it('should render correctly', () => {
        const {container} = render(<Input id="yep" label="Standard input" />);

        expect(container).toMatchSnapshot();
    });

    it('should hide the label', () => {
        const {container} = render(<Input hideLabel={true} id="bob" />);

        expect(container.querySelector('.cmds-label.cmds-g-visuallyhidden')).toBeTruthy();
    });

    it('should render an icon', () => {
        const {container} = render(
            <Input
                id="icon-right"
                placeholder="Search"
                label="Search campaign drafts"
                icon={<SearchIcon size="32" />}
                iconPosition="right"
            />
        );

        expect(container.querySelector('.cmds-icon')).toBeTruthy();
    });

    it('should render an icon in a button', () => {
        const {container} = render(
            <Input
                id="clickable-icon-right"
                placeholder="Search"
                label="Search campaign drafts"
                icon={
                    <Button id="search-button" iconTitle="Search" isIconOnly={true}>
                        <SearchIcon size="32" />
                    </Button>
                }
                iconPosition="right"
            />
        );

        expect(container.querySelector('.cmds-button')).toBeTruthy();
    });

    it('should render correct icon and wrapper position', () => {
        const {container} = render(
            <Input
                id="clickable-icon-right"
                placeholder="Search"
                label="Search campaign drafts"
                icon={
                    <Button id="search-button" iconTitle="Search" isIconOnly={true}>
                        <SearchIcon size="32" />
                    </Button>
                }
                iconPosition="right"
            />
        );

        expect(container.querySelector('.cmds-input-icon-wrapper--position-right')).toBeTruthy();
        expect(container.querySelector('.cmds-input-icon--position-right')).toBeTruthy();
    });

    it('should NOT render position classes if icon and iconPosition is not present', () => {
        const {container} = render(<Input id="clickable-icon-right" placeholder="Search" label="Search campaign drafts" />);

        expect(container.querySelector('.cmds-input-icon-wrapper--position-left')).toBeFalsy();
        expect(container.querySelector('.cmds-input-icon--position-left')).toBeFalsy();
    });

    it('should NOT render position classes if icon is not present but iconPosition is', () => {
        const {container} = render(
            <Input id="clickable-icon-right" placeholder="Search" label="Search campaign drafts" iconPosition="right" />
        );

        expect(container.querySelector('.cmds-input-icon-wrapper--position-right')).toBeFalsy();
        expect(container.querySelector('.cmds-input-icon--position-right')).toBeFalsy();
    });

    it('should set the max length', () => {
        const {container} = render(<Input maxLength="20" id="yep" label="Standard input" />);

        expect(container.querySelector('input').getAttribute('maxLength')).toEqual('20');
    });

    it('should only show the error message if it is invalid', () => {
        const {container: invalidWrapper} = render(
            <Input id="yep" label="hint" placeholder="this is one" errorMessage="yep its an error" isInvalid={true} />
        );

        const {container: validWrapper} = render(<Input id="nope" label="hint" errorMessage="blobby blob blob" isInvalid={false} />);

        expect(validWrapper.querySelector('.cmds-form-hint')).toBeFalsy();

        expect(invalidWrapper.querySelector('.cmds-form-hint')).toBeTruthy();
        expect(invalidWrapper.querySelector('.cmds-form-hint').textContent).toContain('yep its an error');
    });
    it('should render a description', () => {
        const {container} = render(
            <Input description="this is an input" id="yep" label="Place" placeholder="this is one" />
        );

        expect(container.querySelector('.cmds-form-hint').textContent).toContain('this is an input');
    });

    it('should render the counter', () => {
        const {container} = render(
            <Input
                description="this is an input"
                id="yep"
                label="Place"
                placeholder="this is one"
                maxLength={30}
                isCounterVisible={true}
            />
        );

        expect(container.querySelector('.cmds-input__counter')).toBeTruthy();
    });

    it('should render and change the value', () => {

        const InputTextComponent = () => {

            const [someValue, setSomeValue] = useState('');

            return (
                <div>
                <Input
                    description="this is an input"
                    id="yep"
                    label="Place"
                    placeholder="this is one"
                    value={someValue}
                    onChange={(event) => {
                        setSomeValue(event.currentTarget.value);
                    }}
                />
                <button type="button" onClick={() => {
                    setSomeValue('bob');
                }}>Bob</button>
            </div>
            )
        }

        const {container} = render(<InputTextComponent />);

        expect(container.querySelector('input').value).toBe('');

        fireEvent.change(container.querySelector('input'), {target: {
            value: 'wat'
        }});

        expect(container.querySelector('input').value).toBe('wat');

        fireEvent.click(container.querySelector('button'));

        expect(container.querySelector('input').value).toBe('bob');


    });

    it('should accept React ref on Input and allow focus behaviour', () => {
        const InputTextComponent = () => {

            const [someValue, setSomeValue] = useState('');

            const focusRef = useRef(null);

            return (
                <div>
                <Input
                    description="this is an input"
                    id="yep"
                    ref={focusRef}
                    label="Place"
                    placeholder="this is one"
                    value={someValue}
                    onChange={(event) => {
                        setSomeValue(event.currentTarget.value);
                    }}
                />
                <button type="button" onClick={() => {
                    focusRef.current.focus();
                }}>Focus</button>
            </div>
            )
        }

        const {container} = render(<InputTextComponent />);

        fireEvent.click(container.querySelector('button'));

        expect(document.activeElement).toEqual(document.querySelector('input'));
    });
});
