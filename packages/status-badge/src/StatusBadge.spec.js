import {shallow} from 'enzyme';
import React from 'react';
import {StatusBadge} from './StatusBadge';

describe('StatusBadge', () => {
    it('should work', () => {
        const testComponent = shallow(
            <StatusBadge />);

        expect(testComponent).toMatchSnapshot();
    });
    it('should show status and value', () => {
        const testComponent = shallow(
            <StatusBadge
                status="positive"
                value={3.5}
            />);

        expect(testComponent).toMatchSnapshot();
    });
    it('should show result and status', () => {
        const testComponent = shallow(
            <StatusBadge
                result="growth"
                status="positive"
            />);

        expect(testComponent).toMatchSnapshot();
    });
    it('should show tooltip in specified position', () => {
        const testComponent = shallow(
            <StatusBadge
                tooltipPosition="top-center"
            />);

        expect(testComponent).toMatchSnapshot();
    });
});
