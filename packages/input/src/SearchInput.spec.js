import {render, screen, fireEvent} from '@testing-library/react';
import {prettyDOM} from '@testing-library/dom';
import '@testing-library/jest-dom/extend-expect';
import {act} from 'react-dom/test-utils';
import userEvent from '@testing-library/user-event';
import React, {useRef, useState} from 'react';
import {SearchInput} from './SearchInput';
import {Button} from '@cmds/button';
import {SearchIcon} from '@cmds/icon';

describe('SearchInput', () => {
    it('should render correctly with icon', () => {
        const {container} = render(<SearchInput id="test" label="Search!" />);

        expect(container.querySelector('.cmds-icon')).toBeTruthy();
        expect(container).toMatchSnapshot();
    });

    it('should hide the label by default', () => {
        const {container} = render(<SearchInput id="test" label="Search!" />);

        expect(container.querySelector('.cmds-label.cmds-g-visuallyhidden')).toBeTruthy();
    });

    it('should handle the keypress', () => {
        const mockKeyPress = jest.fn();

        const {container} = render(<SearchInput id="test" onKeyPress={mockKeyPress} label="Search!" />);

        fireEvent.keyPress(container.querySelector('input'), {key: 'Enter', code: 13, charCode: 13});

        expect(mockKeyPress).toHaveBeenCalled();


    })

    it('should render and change the input value', () => {

        const SearchInputComponent = () => {

            const [someValue, setSomeValue] = useState('');

            return (
                <div>
                    <SearchInput
                        id="test"
                        label="Search!"
                        value={someValue}
                        onChange={(event) => {
                            setSomeValue(event.currentTarget.value);
                        }}
                        onClear={() => {}}
                    />
                    <button
                        type="button"
                        onClick={() => {
                            setSomeValue('Ramen');
                        }}
                    >
                        Ramen
                    </button>
                </div>
            );
        }

        const {container} = render(<SearchInputComponent />);

        expect(container.querySelector('input').value).toBe('');

        fireEvent.click(container.querySelector('button'));

        expect(container.querySelector('input').value).toBe('Ramen');

        fireEvent.change(container.querySelector('input'), {target: {
            value: 'Spicy',
        }});

        expect(container.querySelector('input').value).toBe('Spicy');

    });

    it('should render the clear button when input has a value and onClear is passed', () => {

        const SearchInputComponent = () => {

            const [someValue, setSomeValue] = useState('');

            return (
                <div>
                    <SearchInput
                        id="test"
                        label="Search!"
                        value={someValue}
                        onChange={(event) => {
                            setSomeValue(event.currentTarget.value);
                        }}
                        onClear={() => {
console.log('dude')
}}
                    />
                </div>
            );
        }

        const {container} = render(<SearchInputComponent />);

        const searchInputField = container.querySelector('.qa-search-input-test');

        userEvent.type(searchInputField, 'S');
        userEvent.type(searchInputField, 'h');
        userEvent.type(searchInputField, 'i');
        userEvent.type(searchInputField, 't');
        expect(searchInputField.value).toBe('Shit');

        expect(container.querySelector('.qa-button-clear-search-test')).toBeTruthy();
    });

    it('should clear the input when clear button is pressed', () => {

        const SearchInputComponent = () => {

            const [someValue, setSomeValue] = useState('');

            return (
                <div>
                    <SearchInput
                        id="test"
                        label="Search!"
                        value={someValue}
                        onChange={(event) => {
                            setSomeValue(event.currentTarget.value);
                        }}
                        onClear={() => setSomeValue('')}
                    />
                </div>
            );
        }

        const {container} = render(<SearchInputComponent />);

        const searchInputField = container.querySelector('.qa-search-input-test');

        userEvent.type(searchInputField, 'S');
        userEvent.type(searchInputField, 'h');
        userEvent.type(searchInputField, 'i');
        userEvent.type(searchInputField, 't');
        expect(searchInputField.value).toBe('Shit');

        expect(container.querySelector('.qa-button-clear-search-test')).toBeTruthy();

        act(() => {
            fireEvent.click(container.querySelector('.qa-button-clear-search-test'));
        });

        expect(searchInputField.value).toBe('');

    });

    it('should accept React ref on SearchInput and allow focus behaviour', () => {
        const SearchInputComponent = () => {

            const [someValue, setSomeValue] = useState('');

            const focusRef = useRef(null);

            return (
                <div>
                    <SearchInput
                        id="test"
                        label="Search!"
                        value={someValue}
                        onChange={(event) => {
                            setSomeValue(event.currentTarget.value);
                        }}
                        ref={focusRef}
                    />
                    <button
                        type="button"
                        onClick={() => {
                            focusRef.current.focus();
                        }}
                    >
                        Ramen
                    </button>
                </div>
            )
        }

        const {container} = render(<SearchInputComponent />);

        fireEvent.click(container.querySelector('button'));

        expect(document.activeElement).toEqual(document.querySelector('input'));
    });
});
