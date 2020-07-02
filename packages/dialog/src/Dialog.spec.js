import React, {Component} from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import {act} from 'react-dom/test-utils';
import { Dialog } from './index';

describe('Dialog', () => {
    it('should have a correct qa hook based on id', () => {
        const {container} = render(<div><Dialog id="test" /></div>);

        expect(container.querySelector('.qa-dialog-test')).toBeTruthy();

    });

    it('should apply correct class for dividers and full screen height', () => {
        const {container} = render(<div><Dialog id="test" hasDividers={true} isFullScreenHeight={true} /></div>);

        expect(container.querySelector('.cmds-dialog--has-dividers')).toBeTruthy();
        expect(container.querySelector('.cmds-dialog--full-screen-height')).toBeTruthy();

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
                />
            </div>
        );

        expect(container.querySelector('.cmds-dialog__footer')).toBeFalsy();

    });

    it('should trigger onClose function when dismissible by close button and outside', () => {
        const testFn = jest.fn();
        const {container} = render(
            <Dialog
                isDismissibleOutside={true}
                onClose={testFn}
            />
        );

        fireEvent.click(container.querySelector('.cmds-dialog__close'));

        expect(testFn).toHaveBeenCalled();

    });
});

