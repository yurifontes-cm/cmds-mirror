import {shallow} from 'enzyme';
import React from 'react';
import {Divider} from './Divider';

/**
 * TESTS
 * it should render with each of the spacing values provided
 * 'small',
            'base',
            'large',
            'x-large',
            '2x-large',
 */
describe('Divider', () => {

    it('should render 2x spacing by default', () => {
        const wrapper = shallow(<Divider />);

        expect(wrapper.find('.cmds-divider--spacing-2x-large').length).toEqual(1);
    });

    it('should render with small spacing', () => {
        const wrapper = shallow(<Divider spacing="small" />);

        expect(wrapper.find('.cmds-divider--spacing-small').length).toEqual(1);
    });

    it('should render with base spacing', () => {
        const wrapper = shallow(<Divider spacing="base" />);

        expect(wrapper.find('.cmds-divider--spacing-base').length).toEqual(1);
    });

    it('should render with large spacing', () => {
        const wrapper = shallow(<Divider spacing="large" />);

        expect(wrapper.find('.cmds-divider--spacing-large').length).toEqual(1);
    });

    it('should render with x-large spacing', () => {
        const wrapper = shallow(<Divider spacing="x-large" />);

        expect(wrapper.find('.cmds-divider--spacing-x-large').length).toEqual(1);
    });

    it('should render with 2x large spacing', () => {
        const wrapper = shallow(<Divider spacing="2x-large" />);

        expect(wrapper.find('.cmds-divider--spacing-2x-large').length).toEqual(1);
    });

    it('should not render an option we do not control', () => {
        const wrapper = shallow(<Divider spacing="5x-large" />);

        expect(wrapper.find('.cmds-divider--spacing-5x-large').length).toEqual(0);
    });
});
