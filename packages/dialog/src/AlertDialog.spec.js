import React, {Component} from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import {act} from 'react-dom/test-utils';
import {AlertDialog} from './AlertDialog';
import {Button} from '@cmds/button';

describe('AlertDialog', () => {
    it('should have a correct qa hook when id is default', () => {
        const {container} = render(
            <div>
                <AlertDialog
                    title="Cancel ‘My campaign 202058’?"
                    description="Once the scheduled campaign has been cancelled it will be moved to Drafts. Please note that this process cannot be undone."
                    primaryButtonSlot={<Button id="yes-cancel" onClick={() => {}}>Yes, cancel</Button>}
                />
            </div>
        );

        expect(container.querySelector('.qa-dialog-alert')).toBeTruthy();

    });
});