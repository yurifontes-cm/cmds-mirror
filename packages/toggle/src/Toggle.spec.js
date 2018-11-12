import {mount, shallow} from 'enzyme';
import React from 'react';
import {Toggle} from './Toggle';

describe('Toggle', () => {
    it('should render the Toggle', () => {
        const wrapper = shallow(<Toggle id="yep"
            name="bob" />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should accept a label for the toggle', () => {
        const wrapper = shallow(<Toggle label="hokay" id="yep"
            name="bob" />);

        expect(wrapper.find('.qa-toggle-legend').text()).toEqual('hokay');
    });

    it('should accept the checked attribute', () => {
        const wrapper = shallow(<Toggle checked={true}
            id="yep"
            name="bob" />);

        expect(wrapper.find('input[checked]').length).toEqual(1);
    });

    it('should trigger the onChange handler', () => {
        const testFn = jest.fn();

        const wrapper = shallow(<Toggle id="yep"
            name="bob"
            onChange={testFn} />);

        wrapper.find('.qa-input-yep').simulate('change', {});

        expect(testFn).toHaveBeenCalled();
    });

    it('should trigger the Click handler', () => {
        const testFn = jest.fn();

        const wrapper = shallow(<Toggle id="yep"
            name="bob"
            onClick={testFn} />);

        wrapper.find('.qa-input-yep').simulate('click', {});

        expect(testFn).toHaveBeenCalled();
    });

    it('should have extensible class name', () => {
        const wrapper = shallow(<Toggle className="hi"
            id="yep"
            name="bob" />);

        expect(wrapper.find('.hi').length).toEqual(1);
    });

    it('should render a qa-hook', () => {
        const wrapper = shallow(<Toggle className="hi"
            id="yep"
            name="bob" />);

        expect(wrapper.find('.qa-input-yep').length).toEqual(1);
    });
});
