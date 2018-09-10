import {mount, shallow} from 'enzyme';
import React from 'react';
import {Spinner} from './Spinner';

/**
 * TESTS
 * it should have extensible classes
 * it should accept alignment options
 * it should accept size options
 */
describe('Spinner', () => {
    it('render correctly', () => {
        const wrapper = shallow(<Spinner />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render size small', () => {
        const wrapper = shallow(<Spinner size="small" />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should render size large', () => {
        const wrapper = shallow(<Spinner size="large" />);

        expect(wrapper).toMatchSnapshot();
    });

    it('should accept center alignment', () => {
        const wrapper = shallow(<Spinner align="center"
            size="large"
                                />);

        expect(wrapper).toMatchSnapshot();
    });
});
