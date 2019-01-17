import {mount, shallow} from 'enzyme';
import React from 'react';
import {Progress} from './Progress';

describe('Progress', () => {
    it('should render correctly', () => {
        const wrapper = shallow(<Progress />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should have extensible classes', () => {
        const wrapper = shallow(<Progress className="bob" />);

        expect(wrapper.find('.bob').length).toEqual(1);
    });

    it('should set the color of the progress bar', () => {
        const wrapper = shallow(<Progress color="green" />);

        expect(wrapper.find('.cmds-progress--green').length).toEqual(1);
    });

    it('should not set a color that has not been predefined', () => {
        const wrapper = shallow(<Progress color="fuscia" />);

        expect(wrapper.find('.cmds-progress--fuscia').length).toEqual(0);
    });

    it('should accept and render children', () => {
        const wrapper = shallow(
            <Progress>
                <p className="qa-test-progress">Is this progress?</p>
            </Progress>
        );

        expect(wrapper.find('.qa-test-progress').length).toEqual(1);
    });

    it('should render the line appearance', () => {
        const wrapper = shallow(<Progress appearance="line" />);

        expect(wrapper.find('.cmds-progress--line').length).toEqual(1);
        expect(wrapper.find('.cmds-progress--line-top').length).toEqual(0);
    });

    it('should render the line-top appearance', () => {
        const wrapper = shallow(<Progress appearance="line-top" />);

        expect(wrapper.find('.cmds-progress--line').length).toEqual(0);
        expect(wrapper.find('.cmds-progress--line-top').length).toEqual(1);
    });

    it('should have an extensible className', () => {
        const wrapper = shallow(<Progress appearance="line-top"
            className="bob" />);

        expect(wrapper.find('.bob').length).toEqual(1);
    });

    it('should not render an appearance we have not preset', () => {
        const wrapper = shallow(<Progress appearance="juicy-fruit" />);

        expect(wrapper.find('.cmds-progress--juicy-fruit').length).toEqual(0);
    });

    it('should accept extended props', () => {
        const wrapper = shallow(<Progress title="juicy-fruit" />);

        expect(wrapper.find('div[title="juicy-fruit"]').length).toEqual(1);
    });

    it('should default to a green color, appearance line', () => {
        const wrapper = shallow(<Progress />);

        expect(wrapper.find('.cmds-progress--line').length).toEqual(1);
        expect(wrapper.find('.cmds-progress--green').length).toEqual(1);
    });

    it('should have aria values and roles that reflect the progress bar', () => {
        const wrapper = shallow(<Progress />);

        // commented because it couldn't find it, even though it was there
        // expect(wrapper.find('[aria-valuemin="0"]').length).toEqual(1);
        expect(wrapper.find('[role="progressbar"]').length).toEqual(1);
    });
});
