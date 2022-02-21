import React from 'react';
import {render, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import {ContentDialog} from './ContentDialog';
import {Button} from '@cmds/button';
import {Spacing} from '@cmds/spacing';

describe('ContentDialog', () => {
    it('should have a correct qa hook when id is default', () => {
        const {container} = render(
            <div>
                <ContentDialog
                    title="Cancel ‘My campaign 202058’?"
                    footerSlot={<div style={{color: '#8e9aad'}}>Step 1 of 2</div>}
                    hasCloseButton={true}
                    hasDividers={true}
                    id="content"
                    isDismissibleOutside={false}
                    isFocusLockDisabled={true}
                    isFooterHidden={false}
                    isFooterSticky={true}
                    size="medium"
                    onClose={() => {}}
                    onOpen={() => {}}
                    primaryButton={
                        <Button onClick={() => {}} type="submit" id="next-id">
                            Next
                        </Button>
                    }
                    secondaryButton={
                        <Button appearance="link-secondary" onClick={() => {}} id="cancel-id">
                            Cancel
                        </Button>
                    }
                    contentSlot={
                        <Spacing inside="medium">
                            <div>Content</div>
                        </Spacing>
                    }
                />
            </div>
        );

        expect(container.querySelector('.qa-dialog-content')).toBeTruthy();
    });

    it('should have cmds-content-dialog', () => {
        const {container} = render(
            <div>
                <ContentDialog
                    title="Cancel ‘My campaign 202058’?"
                    footerSlot={<div style={{color: '#8e9aad'}}>Step 1 of 2</div>}
                    hasCloseButton={true}
                    hasDividers={true}
                    id="content"
                    isDismissibleOutside={false}
                    isFocusLockDisabled={true}
                    isFooterHidden={false}
                    isFooterSticky={true}
                    size="medium"
                    onClose={() => {}}
                    onOpen={() => {}}
                    primaryButton={
                        <Button onClick={() => {}} type="submit" id="next-id">
                            Next
                        </Button>
                    }
                    secondaryButton={
                        <Button appearance="link-secondary" onClick={() => {}} id="cancel-id">
                            Cancel
                        </Button>
                    }
                    contentSlot={
                        <Spacing inside="medium">
                            <div>Content</div>
                        </Spacing>
                    }
                />
            </div>
        );

        expect(container.querySelector('.cmds-content-dialog')).toBeTruthy();
    });
});
