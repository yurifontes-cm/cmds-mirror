import React, {Component} from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import {act} from 'react-dom/test-utils';
import {ChoiceDialog} from './ChoiceDialog';
import {Button} from '@cmds/button';

describe('ChoiceDialog', () => {
    it('should have a correct qa hook when id is default', () => {
        const {container} = render(
            <div>
                <ChoiceDialog
                    title="Edit campaign name"
                    primaryButtonSlot={<Button id="save" onClick={() => {}}>Save</Button>}
                >
                    Hi
                </ChoiceDialog>
            </div>
        );

        expect(container.querySelector('.qa-dialog-choice')).toBeTruthy();

    });

    it('should have trigger the onClose when the x button is clicked', () => {

        const closeFn = jest.fn();
        const {container} = render(
            <div>
                <ChoiceDialog
                    onClose={closeFn}
                    title="Edit campaign name"
                    primaryButtonSlot={<Button id="save" onClick={() => {}}>Save</Button>}
                >
                    Hi
                </ChoiceDialog>
            </div>
        );

        fireEvent.click(container.querySelector('.qa-dialog-choice-close-button'));

        expect(closeFn).toHaveBeenCalled();

    });
});