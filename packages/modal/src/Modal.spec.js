import {render, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';

import React from 'react';
import {Modal} from './Modal';

const className = '.cmds-modal';


describe('Modal', () => {

    it('should be true', () => {
        expect(true).toBe(true);
    })

    it('should have a correct qa hook based on id', () => {
        const {container} = render(<div><Modal id="testymctest">Button</Modal></div>);

        expect(container.querySelector('.qa-modal-testymctest')).toBeTruthy();

    });

    it('opens modal with correct heading text', () => {
        const {container} = render(<Modal id="modal" heading="Are you sure you want to skip?">Button</Modal>);

        expect(container.querySelector('.cmds-modal__heading').textContent).toEqual('Are you sure you want to skip?');
    });

    it('opens modal with correct footer text if footer text is provided', () => {
        const {container} = render(<Modal id="modal" footerText="Note: this is footer text.">Button</Modal>);

        expect(container.querySelector('.cmds-modal__footer-text').textContent).toEqual('Note: this is footer text.');
    });

    it('opens modal with width set to pixels when width prop is used', () => {
        const {container} = render(<Modal id="modal" width={651}>651 pixels!</Modal>);

        expect(container.querySelector('.cmds-modal')).toHaveStyle('--cmds-interface-modal-width: 651px');
    });

    it('opens modal with `overflow-y: auto` when scrollableContent prop is set to true', () => {
        const {container} = render(<Modal id="modal" scrollableContent={true}>Scrollable content!</Modal>);

        expect(container.querySelector('.cmds-modal__content')).toHaveStyle('overflow-y: auto');
    });

    it('opens modal with `overflow-y: initial` when scrollableContent prop is set to false', () => {
        const {container} = render(<Modal id="modal" scrollableContent={false}>Not scrollable content!</Modal>);

        expect(container.querySelector('.cmds-modal__content')).toHaveStyle('overflow-y: initial');
    });
});
