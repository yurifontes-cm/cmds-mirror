
import React, {useState, useRef} from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import {InlineDialog} from './index';

const PropsControlledInlineDialogWithFocusableElements = ({
    onTriggerClick = () => {},
    onClose = () => {},
    onKeyDown = () => {},
}) => {

    const [isDialogOpen, setDialogOpen] = useState(false);

    return (
        <div>
           <InlineDialog
               onTriggerClick={(openState) => {
                setDialogOpen(openState);
                onTriggerClick(openState);
            }}
               onClose={() => {
                setDialogOpen(false);
                onClose();
            }}
               onKeyDown={(event) => {
                onKeyDown(event);
            }}
               isDialogControlledOpen={isDialogOpen}
               id="props-controlled"
               buttonSlot={
                <button
                    className="qa-trigger-button"
                    style={{
                    padding: '2px 8px',
                    border: '1px solid #ddd',
                    background: isDialogOpen ? '#ddd' : '#fff',
                }}>Toggle dialog</button>
               }
               offset={{
                   top: '38px',
               }}
               contentSlot={
               <div className="qa-content" style={{padding: '2rem'}}>
                  Hokay

                  <input type="text" className="qa-dialog-input" />

                  <input type="text" className="qa-dialog-input-two" />

                  <button type="button" className="qa-close-button">Close me</button>
               </div>
            }
           />
        </div>
    )
}

const SimpleInlineDialog = ({
    onTriggerClick = () => {},
    onClose = () => {},
    onKeyDown = () => {},
}) => {

    const [isDialogOpen, setDialogOpen] = useState(false);

    return (
        <div>
           <InlineDialog
               width="100px"
               onTriggerClick={(openState) => {
                setDialogOpen(openState);
                onTriggerClick(openState);
            }}
               onClose={() => {
                setDialogOpen(false);
                onClose();
            }}
               onKeyDown={(event) => {
                onKeyDown(event);
            }}
               isDialogControlledOpen={isDialogOpen}
               id="props-controlled"
               buttonSlot={
                <button
                    className="qa-trigger-button"
                    style={{
                    padding: '2px 8px',
                    border: '1px solid #ddd',
                    background: isDialogOpen ? '#ddd' : '#fff',
                }}>Toggle dialog</button>
               }
               offset={{
                   top: '38px',
               }}
               contentSlot={
               <div className="qa-content" style={{padding: '2rem'}}>
                  Hokay

                  <input type="text" className="qa-dialog-input" />

                  <input type="text" className="qa-dialog-input-two" />

                  <button type="button" className="qa-close-button">Close me</button>
               </div>
            }
           />
        </div>
    )
}


describe('InlineDialog', () => {
    it('should work', () => {
        const {container} = render(<PropsControlledInlineDialogWithFocusableElements />);

        expect(container).toBeTruthy();
    });

    it('should generate inline styles correctly when width is specified' , () => {

        const {container} = render(<SimpleInlineDialog />);
        fireEvent.click(container.querySelector('.qa-trigger-button'));

        expect(container.querySelector('.cmds-inline-dialog__box')).not.toHaveStyle('min-width: 255px');
        expect(container.querySelector('.cmds-inline-dialog__box')).toHaveStyle('width: 100px');

    });

    it('should generate inline styles correctly when width is NOT specified' , () => {

        const {container} = render(<PropsControlledInlineDialogWithFocusableElements />);
        fireEvent.click(container.querySelector('.qa-trigger-button'));

        expect(container.querySelector('.cmds-inline-dialog__box')).toHaveStyle('min-width: 255px');
        expect(container.querySelector('.cmds-inline-dialog__box')).toHaveStyle('width: auto');

    });

    it('should open the dialog when the trigger is clicked' , () => {

        const {container} = render(<PropsControlledInlineDialogWithFocusableElements />);

        expect(container.querySelector('.qa-content')).toBeFalsy();

        fireEvent.click(container.querySelector('.qa-trigger-button'));

        expect(container.querySelector('.qa-content')).toBeTruthy();

    });

    it('should open the dialog when the trigger is clicked' , () => {

        const {container} = render(<PropsControlledInlineDialogWithFocusableElements />);

        expect(container.querySelector('.qa-content')).toBeFalsy();

        fireEvent.click(container.querySelector('.qa-trigger-button'));

        expect(container.querySelector('.qa-content')).toBeTruthy();

    });

    it('should close when you click the button while the dialog is open', () => {

        const {container} = render(
        <div><PropsControlledInlineDialogWithFocusableElements /></div>);

        expect(container.querySelector('.qa-content')).toBeFalsy();

        fireEvent.click(container.querySelector('.qa-trigger-button'));

        expect(container.querySelector('.qa-content')).toBeTruthy();

        fireEvent.click(container.querySelector('.qa-trigger-button'));

        expect(container.querySelector('.qa-content')).toBeFalsy();

    });

    it('should close when you hit escape and the dialog is focused while the dialog is open', () => {

        const {container} = render(
        <div>
            <button type="button" className="qa-outside">outside</button>
            <PropsControlledInlineDialogWithFocusableElements />
        </div>);

        expect(container.querySelector('.qa-content')).toBeFalsy();

        fireEvent.click(container.querySelector('.qa-trigger-button'));

        expect(container.querySelector('.qa-content')).toBeTruthy();

        fireEvent.keyDown(container.querySelector('.qa-content'), {key: 'Escape', code: 'Escape'});

        expect(container.querySelector('.qa-content')).toBeFalsy();


    });

    it('should fire callbacks when different events happen', () => {

        const triggerMock = jest.fn();
        const closeMock = jest.fn();
         const {container} = render(
        <div>
            <button type="button" className="qa-outside">outside</button>
            <PropsControlledInlineDialogWithFocusableElements onClose={closeMock} onTriggerClick={triggerMock} />
        </div>);

        fireEvent.click(container.querySelector('.qa-trigger-button'));

        expect(triggerMock).toHaveBeenCalled();

        fireEvent.keyDown(container.querySelector('.qa-trigger-button'), {key: 'Escape', code: 'Escape'});

        expect(closeMock).toHaveBeenCalled();
    });

    it('should close the modal when you click outside the modal', () => {
        const triggerMock = jest.fn();
        const closeMock = jest.fn();
         const {container} = render(
        <div>
            <button type="button" className="qa-outside">outside</button>
            <PropsControlledInlineDialogWithFocusableElements onClose={closeMock} onTriggerClick={triggerMock} />
        </div>);

        fireEvent.click(container.querySelector('.qa-trigger-button'));

        expect(triggerMock).toHaveBeenCalled();

        fireEvent.mouseDown(container.querySelector('.qa-outside'));

        expect(closeMock).toHaveBeenCalled();
    });

    it('should be able to focus the dialog via ref', () => {
        const mockDimension = jest.fn();
        const PropsControlledInlineDialogRef = () => {
            const [isDialogOpen, setDialogOpen] = useState(false);

            const dialogRef = useRef(null);

            return (
                <div>
                    <InlineDialog
                        id="props-controlled"
                        onTriggerClick={(openState) => {
                            setDialogOpen(openState);
                        }}
                        onClose={() => {}}
                        ref={dialogRef}
                        isDialogControlledOpen={isDialogOpen}
                        buttonSlot={
                            <button
                                className="qa-trigger-button"
                                style={{
                                    padding: '2px 8px',
                                    border: '1px solid #ddd',
                                    background: isDialogOpen ? '#ddd' : '#fff',
                                }}>
                                Toggle dialog
                            </button>
                        }
                        offset={{
                            top: '38px',
                        }}
                        contentSlot={
                            <div className="qa-content" style={{padding: '2rem'}}>
                                Hokay
                                <input type="text" className="qa-dialog-input" />
                                <input type="text" className="qa-dialog-input-two" />
                                <button type="button" className="qa-dimensions-button" onClick={() => {
                                    const dimensions = dialogRef.current.getBoundingClientRect();
                                    mockDimension(dimensions);
                                }}>
                                    Get dimensions
                                </button>
                            </div>
                        }
                    />
                </div>
            )
        }

        const {container} = render(<PropsControlledInlineDialogRef />);

        fireEvent.click(container.querySelector('.qa-trigger-button'));

        const focusButton = container.querySelector('.qa-dimensions-button');

        expect(focusButton).toBeTruthy();

        fireEvent.click(focusButton);

        expect(mockDimension).toHaveBeenCalled();
        expect(mockDimension).toHaveBeenCalledWith({
            x: 0,
            y: 0,
            bottom: 0,
            height: 0,
            left: 0,
            right: 0,
            top: 0,
            width: 0,
        });
    })
});
