import {mount, shallow} from 'enzyme';
import React from 'react';
import {Box} from './Box';

/**
 * TESTS
 * it should render its children
 * it should render the dark appearance
 * it should render the light apperaance by default
 */
describe('Box', () => {
    it('should render', () => {
        const wrapper = mount(
            <Box>
                <p>Campaign Monitor</p>
            </Box>
        );

        expect(wrapper).toMatchSnapshot();
    });

    it('should render its children', () => {
        const wrapper = mount(
            <Box>
                <p className="qa-box-test">Campaign Monitor</p>
            </Box>
        );

        expect(wrapper.find('.qa-box-test').length).toEqual(1);

    });

    it('should render with the dark appearance', () => {
        const wrapper = mount(
            <Box appearance="dark">
                <p>Campaign Monitor</p>
            </Box>
        );

        expect(wrapper.find('.cmds-box--dark').length).toEqual(1);
    });

    it('should render with the light appearance', () => {
        const wrapper = mount(
            <Box appearance="light">
                <p>Campaign Monitor</p>
            </Box>
        );

        expect(wrapper.find('.cmds-box--light').length).toEqual(1);
    });

    it('should default to the light appearance', () => {
        const wrapper = mount(
            <Box>
                <p>Campaign Monitor</p>
            </Box>
        );

        expect(wrapper.find('.cmds-box--light').length).toEqual(1);
    });

    it('should not render an appearance we have not defined', () => {
        const wrapper = mount(
            <Box appearance="clown">
                <p>Campaign Monitor</p>
            </Box>
        );

        expect(wrapper.find('.cmds-box--clown').length).toEqual(0);
    });

    it('should render a close button when `onClose` is defined', () => {
        const wrapper = shallow(
            <Box onClose={() => {}}>
                <p>Campaign Monitor</p>
            </Box>
        );

        expect(wrapper.find('.cmds-box__close').length).toEqual(1);
    });

    it('should render correct spacing', () => {
        const wrapper = mount(
            <Box
                topSpacing="large"
                rightSpacing="small"
                bottomSpacing="tiny"
                leftSpacing="x-large"
            >
                <p>Campaign Monitor</p>
            </Box>
        );

        expect(wrapper.find('.cmds-box--spacing-top-large').length).toEqual(1);
        expect(wrapper.find('.cmds-box--spacing-right-small').length).toEqual(1);
        expect(wrapper.find('.cmds-box--spacing-bottom-tiny').length).toEqual(1);
        expect(wrapper.find('.cmds-box--spacing-left-x-large').length).toEqual(1);
    });
});
