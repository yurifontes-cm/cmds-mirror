import {render, fireEvent} from '@testing-library/react';
import {prettyDOM} from '@testing-library/dom';
import userEvent from '@testing-library/user-event'
import React, {useEffect, useState} from 'react';
import {EditInline} from './EditInline';

describe('EditInline', () => {
    it('should render', () => {
        const {container} = render(<EditInline
            ariaLabel="Name your campaign"
            buttonText="Rename"
            id="default"
            value={'bob'} />);

        expect(container).toMatchSnapshot();
    });

    it('should have the correct qa hook', () => {
        const {container} = render(<EditInline
            ariaLabel="Name your campaign"
            buttonText="Rename"
            id="default"
            value={'bob'} />);

            expect(container.querySelector('.qa-edit-inline-button-default')).toBeTruthy();
    });

    it('should have temporary update behaviour if type is confirm', () => {

        const confirmFn = jest.fn();

        const {container} = render(<EditInline
            ariaLabel="Name your campaign"
            buttonText="Rename"
            id="confirm"
            onSave={(textValue) => {
                confirmFn(textValue);
            }}
            value={'bob'} />);

        const editButton = container.querySelector('.qa-edit-inline-button-confirm');

        userEvent.click(editButton);

        const input = container.querySelector('.qa-input-editable-confirm');

        expect(input).toBeDefined();

        userEvent.type(input, 'wat');

        expect(confirmFn).not.toHaveBeenCalled();

        userEvent.click(container.querySelector('.qa-edit-inline-save-button'));

        expect(confirmFn).toHaveBeenCalled();
    });

    it('should have instant update behaviour if type is basic', () => {

        const basicTestFn = jest.fn();

        const TestComponent = () => {

            const [textValue, setTextValue] = useState('bob');

            return (<EditInline
                ariaLabel="Name your campaign"
                buttonText="Rename"
                id="basic"
                type="basic"
                onSave={(value) => {
                setTextValue(value);
                basicTestFn(value);
            }}
                value={textValue} />)
        }

        const {container} = render(<TestComponent />);

        const editButton = container.querySelector('.qa-edit-inline-button-basic');

        userEvent.click(editButton);

        expect(container.querySelector('.qa-input-editable-basic')).toBeDefined();

        userEvent.type(container.querySelector('.qa-input-editable-basic'), 'Hello, World!');

        expect(basicTestFn).toHaveBeenCalled();
    });

    it('should call onExit when exiting from the editable state by mouse (basic)', () => {

        const exitTestFn = jest.fn();

        const TestComponent = () => {

            const [textValue, setTextValue] = useState('bob');

            return (
                <EditInline
                    ariaLabel="Name your campaign"
                    buttonText="Rename"
                    id="basic"
                    type="basic"
                    onSave={(value) => {
                        setTextValue(value);
                    }}
                    onExit={exitTestFn}
                    value={textValue}
                />)
        }

        const {container} = render(<TestComponent />);

        const editButton = container.querySelector('.qa-edit-inline-button-basic');

        userEvent.click(editButton);

        userEvent.type(container.querySelector('.qa-input-editable-basic'), 'Hello, World!');

        userEvent.click(document.querySelector('body'));

        expect(exitTestFn).toHaveBeenCalled();
    });

    it('should call onExit when exiting from the editable state by keyboard (basic)', () => {

        const exitTestFn = jest.fn();

        const TestComponent = () => {

            const [textValue, setTextValue] = useState('bob');

            return (
                <EditInline
                    ariaLabel="Name your campaign"
                    buttonText="Rename"
                    id="basic"
                    type="basic"
                    onSave={(value) => {
                        setTextValue(value);
                    }}
                    onExit={exitTestFn}
                    value={textValue}
                />)
        }

        const {container} = render(<TestComponent />);

        const editButton = container.querySelector('.qa-edit-inline-button-basic');

        userEvent.click(editButton);

        fireEvent.keyDown(container.querySelector('.qa-input-editable-basic'), {key: 'Escape', code: 'Escape'});

        expect(exitTestFn).toHaveBeenCalled();
    });

    it('should call onExit when exiting from the editable state by mouse (confirm)', () => {

        const basicTestFn = jest.fn();
        const exitTestFn = jest.fn();

        const TestComponent = () => {

            const [textValue, setTextValue] = useState('bob');

            return (
                <EditInline
                    ariaLabel="Name your campaign"
                    buttonText="Rename"
                    id="confirm"
                    type="confirm"
                    onSave={(value) => {
                        setTextValue(value);
                        basicTestFn(value);
                    }}
                    onExit={exitTestFn}
                    value={textValue}
                />)
        }

        const {container} = render(<TestComponent />);

        const editButton = container.querySelector('.qa-edit-inline-button-confirm');

        userEvent.click(editButton);

        userEvent.type(container.querySelector('.qa-input-editable-confirm'), 'Hello, World!');

        userEvent.click(document.querySelector('body'));

        expect(exitTestFn).toHaveBeenCalled();
    });

    it('should call onExit when exiting from the editable state by keyboard (confirm)', () => {

        const exitTestFn = jest.fn();

        const TestComponent = () => {

            const [textValue, setTextValue] = useState('bob');

            return (
                <EditInline
                    ariaLabel="Name your campaign"
                    buttonText="Rename"
                    id="confirm"
                    type="confirm"
                    onSave={(value) => {
                        setTextValue(value);
                    }}
                    onExit={exitTestFn}
                    value={textValue}
                />)
        }

        const {container} = render(<TestComponent />);

        const editButton = container.querySelector('.qa-edit-inline-button-confirm');

        userEvent.click(editButton);

        fireEvent.keyDown(container.querySelector('.qa-input-editable-confirm'), {key: 'Escape', code: 'Escape'});

        expect(exitTestFn).toHaveBeenCalled();
    });

    it('should call onExit when exiting from the editable state by “Cancel” (confirm)', () => {

        const exitTestFn = jest.fn();

        const TestComponent = () => {

            const [textValue, setTextValue] = useState('bob');

            return (
                <EditInline
                    ariaLabel="Name your campaign"
                    buttonText="Rename"
                    id="confirm"
                    type="confirm"
                    onSave={(value) => {
                        setTextValue(value);
                    }}
                    onExit={exitTestFn}
                    value={textValue}
                />)
        }

        const {container} = render(<TestComponent />);

        const editButton = container.querySelector('.qa-edit-inline-button-confirm');

        userEvent.click(editButton);

        const cancelButton = container.querySelector('.qa-edit-inline-cancel-button');

        userEvent.click(cancelButton);

        expect(exitTestFn).toHaveBeenCalled();
    });

});
