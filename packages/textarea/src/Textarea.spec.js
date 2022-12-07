import {render, fireEvent} from '@testing-library/react';
import {Textarea as SolarTextarea} from '@solar/react-textarea';
import '@testing-library/jest-dom/extend-expect';
import React, {useRef} from 'react';
import {Textarea} from './Textarea';

describe('Textarea', () => {
    it('should render correct qa hook', () => {
        const {container} = render(<Textarea id="testymctest" isInvalid={true} label="Standard textarea" />);

        expect(container.querySelectorAll('.qa-textarea-testymctest').length).toEqual(1);
    });

    it('should render the custom counter', () => {
        const {container} = render(<Textarea id="testymctest" label="Counter textarea" isCounterVisible={true} counterSlot={<React.Fragment>over 9000</React.Fragment>} />);

        const counter = container.querySelector('.cmds-textarea__counter');

        expect(counter.textContent).toEqual('over 9000');

    })

    it('should render focused', () => {
        const {container} = render(
            <Textarea id="focus" autoFocus={true} label="Standard with focus" placeholder="Placeholder text" />
        );

        expect(container).toMatchSnapshot();
    });

    it('should render with a placeholder', () => {
        const {container} = render(
            <Textarea id="placeholder" label="Standard with placeholder" placeholder="Placeholder text" />
        );

        expect(container).toMatchSnapshot();
    });

    // TODO: it probably should only accept a text node to prevent errors

    it('should render with pre-filled text', () => {
        const {container} = render(
            <Textarea id="pre-filled" label="Standard with pre-filled text" value="Hello!" onChange={() => {}} />
        );

        expect(container.querySelector('.cmds-textarea__inner').value).toEqual('Hello!');
    });

    it('should render with a placeholder and pre-filled text', () => {
        const {container} = render(
            <Textarea
                id="placeholder-pre-filled"
                label="Standard with placeholder and pre-filled text"
                placeholder="Fill me out!"
                value="Hello!"
                onChange={() => {}}
            />
        );

        expect(container).toMatchSnapshot();
    });

    it('should render with a description', () => {
        const {container} = render(
            <Textarea description="Type something in the textarea" id="description" label="Standard with description" />
        );

        expect(container.querySelector('.cmds-form-hint').textContent).toEqual('Type something in the textarea');
    });

    it('should render with a hidden label', () => {
        const {container} = render(<Textarea hideLabel={true} id="hidden-label" label="Standard with hidden label" />);

        expect(container).toMatchSnapshot();
    });

    it('should render with an error if it is invalid', () => {
        const {container} = render(
            <Textarea errorMessage="Oh dear" id="error-message" isInvalid={true} label="Standard with error" />
        );

        expect(container.querySelectorAll('.cmds-textarea.is-invalid').length).toEqual(1);

        expect(container.querySelector('.cmds-form-hint').textContent).toEqual('Oh dear');
    });

    it('should render disabled', () => {
        const {container} = render(<Textarea disabled={true} id="disabled" label="Standard disabled textarea" />);

        expect(container.querySelectorAll('textarea[disabled]').length).toEqual(1);
    });

    it('should render the counter', () => {

        const TEXTAREA_MAX_LENGTH = 500;

        const {container} = render(
            <Textarea
                id="textarea-standard"
                label="Eat food"
                isCounterVisible={true}
                maxLength={TEXTAREA_MAX_LENGTH} />
        );

        const counter = container.querySelector('.cmds-textarea__counter');

        expect(counter).toBeInTheDocument();

        expect(counter.textContent).toEqual(`0 / ${TEXTAREA_MAX_LENGTH}`);

    });

    it('should render small height', () => {
        const {container} = render(<Textarea height="small" id="testymctest" label="Standard textarea" />);

        expect(container.querySelectorAll('.cmds-textarea--small').length).toEqual(1);
    });

    it('should render medium height', () => {
        const {container} = render(<Textarea height="medium" id="testymctest" label="Standard textarea" />);

        expect(container.querySelectorAll('.cmds-textarea--medium').length).toEqual(1);
    });

    it('should render large height', () => {
        const {container} = render(<Textarea height="large" id="testymctest" label="Standard textarea" />);

        expect(container.querySelectorAll('.cmds-textarea--large').length).toEqual(1);
    });

    it('should render x-large height', () => {
        const {container} = render(<Textarea height="x-large" id="testymctest" label="Standard textarea" />);

        expect(container.querySelectorAll('.cmds-textarea--x-large').length).toEqual(1);
    });

    it('should render contents of toolbarSlot', () => {
        const {container} = render(<Textarea height="x-large" id="testymctest" label="Standard textarea" toolbarSlot={<div>I like doughnuts</div>} />);

        expect(container.querySelector('.cmds-textarea__toolbar').textContent).toBe('I like doughnuts');
    });

    it('should accept React ref on Textarea and allow focus behaviour', () => {
        const TextAreaComponent = () => {


            const focusRef = useRef(null);

            return (
                <div>
                <Textarea ref={focusRef} height="large" id="testymctest" label="Standard textarea" />
                <button
                    type="button" onClick={() => {
                    focusRef.current.focus();
                }}>Focus</button>
            </div>
            )
        }

        const {container} = render(<TextAreaComponent />);

        fireEvent.click(container.querySelector('button'));

        expect(document.activeElement).toEqual(document.querySelector('textarea'));
    });
});
