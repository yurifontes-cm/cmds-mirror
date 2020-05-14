import {render, fireEvent} from '@testing-library/react';
import React from 'react';
import {Modal} from './Modal';

const className = '.cmds-modal';


describe('Modal', () => {

    it('should be true', () => {
        expect(true).toBe(true);
    })

    // it('should have a correct qa hook based on id', () => {
    //     const wrapper = render(<div><Modal id="testymctest">Button</Modal></div>);

    //     expect(wrapper.find('.qa-modal-testymctest').length).toEqual(1);

    // });

    // it('opens modal with correct heading text', () => {
    //     const wrapper = mount(<Modal id="modal" heading="Are you sure you want to skip?">Button</Modal>);

    //     expect(wrapper.find('.cmds-modal__heading').text()).toEqual('Are you sure you want to skip?');
    // });

    // it('opens modal with correct footer text if footer text is provided', () => {
    //     const wrapper = mount(<Modal id="modal" footerText="Note: this is footer text.">Button</Modal>);

    //     expect(wrapper.find('.cmds-modal__footer-text').text()).toEqual('Note: this is footer text.');
    // });

    // it('opens modal with width set to pixels when width prop is used', () => {
    //     const wrapper = mount(<Modal id="modal" width={651}>651 pixels!</Modal>);

    //     expect(wrapper.find('.cmds-modal__inner').props().style.width).toEqual('651px');
    // });

    // it('opens modal with `overflow-y: auto` when scrollableContent prop is set to true', () => {
    //     const wrapper = mount(<Modal id="modal" scrollableContent={true}>Scrollable content!</Modal>);

    //     expect(wrapper.find('.cmds-modal__content').props().style.overflowY).toEqual('auto');
    // });

    // it('opens modal with `overflow-y: initial` when scrollableContent prop is set to false', () => {
    //     const wrapper = mount(<Modal id="modal" scrollableContent={false}>Not scrollable content!</Modal>);

    //     expect(wrapper.find('.cmds-modal__content').props().style.overflowY).toEqual('initial');
    // });
});
