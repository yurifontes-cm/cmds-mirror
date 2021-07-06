import React, {Component} from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import {act} from 'react-dom/test-utils';
import {Dialog} from './index';

describe('Dialog', () => {
    it('should have a correct qa hook based on id', () => {
        const {container} = render(
            <div>
                <Dialog
                    id="test"
                    contentSlot={<div>Hi</div>}
                    ariaLabel="Dialog title"
                />
            </div>
        );

        expect(container.querySelector('.qa-dialog-test')).toBeTruthy();

    });

    it('should show infotip for close button', () => {
        const {container} = render(
            <div>
                <Dialog
                    id="test"
                    appearance="takeover"
                    contentSlot={<div>Hi</div>}
                    ariaLabel="Dialog title"
                />
            </div>
        );

        expect(container.querySelector('.cmds-dialog__close-popover')).toBeTruthy();

    });

    it('should apply correct class for takeover appearance', () => {
        const {container} = render(
            <div>
                <Dialog
                    id="test"
                    appearance="takeover"
                    contentSlot={<div>Hi</div>}
                    ariaLabel="Dialog title"
                />
            </div>
        );

        expect(container.querySelector('.cmds-dialog--appearance-takeover')).toBeTruthy();

    });

    it('should apply maxHeight to the dialog', () => {
        const {container} = render(
            <div>
                <Dialog
                    maxHeight="50vh"
                    id="test"
                    hasDividers={true}
                    isFullScreenHeight={true}
                    contentSlot={<div>Hi</div>}
                    ariaLabel="Dialog title"
                />
            </div>
        );

        expect(container.querySelector('.cmds-dialog__inner')).toHaveStyle(`max-height: 50vh`);

    });

    it('should apply correct class for dividers and full screen height', () => {
        const {container} = render(
            <div>
                <Dialog
                    id="test"
                    hasDividers={true}
                    isFullScreenHeight={true}
                    contentSlot={<div>Hi</div>}
                    ariaLabel="Dialog title"
                />
            </div>
        );

        expect(container.querySelector('.cmds-dialog--has-dividers')).toBeTruthy();
        expect(container.querySelector('.cmds-dialog--full-screen-height')).toBeTruthy();

    });

    it('should have scrollable content by default', () => {
        const {container} = render(
            <div>
                <Dialog
                    id="test"
                    hasDividers={true}
                    isFullScreenHeight={true}
                    contentSlot={<div>Hi</div>}
                    ariaLabel="Dialog title"
                />
            </div>
        );

        expect(container.querySelector('.cmds-dialog--is-overflow-disabled')).toBeFalsy();

    });

    it('should apply correct class for removing scrollable content', () => {
        const {container} = render(
            <div>
                <Dialog
                    id="test"
                    isContentScrollable={false}
                    contentSlot={<div>Hi</div>}
                    ariaLabel="Dialog title"
                    headingSlot={
                        <div className="cmds-g-layout-pinned cmds-g-layout-vertical-center">
                            <div>
                                <h1 style={{fontSize: '18px'}}>Remove email addresses</h1>
                            </div>
                            <div style={{color: '#8e9aad'}}>
                                Step 1 of 2
                            </div>
                        </div>
                    }
                    width="666px"
                />
            </div>
        );

        expect(container.querySelector('.cmds-dialog--is-overflow-disabled')).toBeTruthy();

    });

    it('should apply correct class for allowing dialog to be scrollable', () => {
        const {container} = render(
            <div>
                <Dialog
                    id="test"
                    isScrollable={true}
                    contentSlot={<div>Hi</div>}
                    ariaLabel="Dialog title"
                    headingSlot={
                        <div className="cmds-g-layout-pinned cmds-g-layout-vertical-center">
                            <div>
                                <h1 style={{fontSize: '18px'}}>Remove email addresses</h1>
                            </div>
                            <div style={{color: '#8e9aad'}}>
                                Step 1 of 2
                            </div>
                        </div>
                    }
                    width="666px"
                />
            </div>
        );

        expect(container.querySelector('.cmds-dialog--is-scrollable')).toBeTruthy();

    });

    it('should display headingSlot', () => {
        const {container} = render(
            <div>
                <Dialog
                    id="test"
                    headingSlot={<div>Hi</div>}
                    contentSlot={<div>Hi</div>}
                    ariaLabel="Dialog title"
                />
            </div>
        );

        expect(container.querySelector('.cmds-dialog__header')).toBeTruthy();

    });

    it('should display actionSlot', () => {
        const {container} = render(
            <div>
                <Dialog
                    id="test"
                    actionSlot={[
                        {
                            appearance: 'primary',
                            text: 'Yes',
                            onClick: () => {
                                setDialogActive(false);
                            },
                        }
                    ]}
                    contentSlot={<div>Hi</div>}
                    ariaLabel="Dialog title"
                />
            </div>
        );

        expect(container.querySelector('.cmds-dialog__footer')).toBeTruthy();

    });

    it('should not display actionSlot if footerSlot is provided', () => {
        const {container} = render(
            <div>
                <Dialog
                    id="test"
                    footerSlot={<div>Hi</div>}
                    actionSlot={[
                        {
                            appearance: 'primary',
                            text: 'Yes',
                            onClick: () => {
                                setDialogActive(false);
                            },
                        }
                    ]}
                    contentSlot={<div>Hi</div>}
                    ariaLabel="Dialog title"
                />
            </div>
        );

        expect(container.querySelector('.cmds-dialog__footer')).toBeFalsy();

    });

    it('should render bottom divider if custom footerSlot is used and hasDividers is true', () => {
        const {container} = render(
            <div>
                <Dialog
                    id="test"
                    footerSlot={<div>Hi</div>}
                    hasDividers={true}
                    contentSlot={<div>Hi</div>}
                    ariaLabel="Dialog title"
                />
            </div>
        );

        expect(container.querySelector('.cmds-dialog.cmds-dialog--has-dividers')).toBeTruthy();
        expect(container.querySelector('.cmds-dialog__content')).toBeTruthy();
        expect(container.querySelector('.cmds-dialog__footer')).toBeTruthy();

    });

    it('should NOT render padding inside footer if custom footerSlot is used and hasDividers is true', () => {
        const {container} = render(
            <div>
                <Dialog
                    id="test"
                    footerSlot={<div>Hi</div>}
                    hasDividers={true}
                    contentSlot={<div>Hi</div>}
                    ariaLabel="Dialog title"
                />
            </div>
        );

        expect(container.querySelector('.cmds-dialog__footer.cmds-dialog__footer--footerslot')).toBeTruthy();

    });

    it('should trigger onClose function when dismissible by close button and outside', () => {
        const testFn = jest.fn();
        const {container} = render(
            <Dialog
                id="test"
                isDismissibleOutside={true}
                onClose={testFn}
                contentSlot={<div>Hi</div>}
                ariaLabel="Dialog title"
            />
        );

        fireEvent.click(container.querySelector('.qa-dialog-test-close-button'));

        expect(testFn).toHaveBeenCalled();

    });
});

