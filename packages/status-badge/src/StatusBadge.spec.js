import {shallow} from 'enzyme';
import React from 'react';
import {StatusBadge} from './StatusBadge';

/**
 * TESTS
 * it should render the value of the growth or reduction
 * it should render the different types of results: growth, neutral, reduction
 * it should show the type of change: empty, negative, neutral, positive
 *
*/

describe('StatusBadge', () => {
    it('should work', () => {
        const testComponent = shallow(
            <StatusBadge
                id="example-1"
            />);

        expect(testComponent).toMatchSnapshot();
    });
    it('should show status and value', () => {
        const testComponent = shallow(
            <StatusBadge
                id="example-2"
                status="positive"
                value={3.5}
            />);

        expect(testComponent).toMatchSnapshot();
    });
    it('should show result and status', () => {
        const testComponent = shallow(
            <StatusBadge
                id="example-3"
                result="growth"
                status="positive"
            />);

        expect(testComponent).toMatchSnapshot();
    });
    it('should show tooltip in specified position', () => {
        const testComponent = shallow(
            <StatusBadge
                id="example-4"
                tooltipPosition="top-center"
            />);

        expect(testComponent).toMatchSnapshot();
    });
});
