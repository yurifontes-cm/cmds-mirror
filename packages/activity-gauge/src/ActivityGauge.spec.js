import React from 'react';
import {ActivityGauge} from './ActivityGauge';
import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';

// describe('CloseButton', () => {
//     it('should have a working qaHook', () => {

//         const {container} = render(<CloseButton qaHook="hook-test" />);

//         const qaHook = container.querySelector('.qa-hook-test');

//         expect(qaHook).toBeTruthy();
//     })
// });

describe('ActivityGauge', () => {

    it('should render (default with heading)', () => {
        const {container} = render(
            <ActivityGauge
                heading="Heading text"
            />
        );

        expect(screen.getByRole('heading')).toHaveTextContent('Metrics for: Heading text');
    });
    
    it('should render percentage', () => {
        const {container} = render(
            <ActivityGauge
                heading="Heading text"
                valuePercentage={50}
            />
        );

        expect(screen.getByText('50%')).toBeTruthy();
    });

    it('should render status badge', () => {
        const {container} = render(
            <ActivityGauge
                comparisonPercentage={40}
                comparisonValue={160009}
                periodOfTime="30 days"
                heading="New subscribers"
                id="new-subscribers"
                statusBadgeResult="reduction"
                statusBadgeStatus="positive"
                statusBadgeValue={4.99}
                value={156608}
                valuePercentage={50}
            />
        );
        
        expect(container.textContent).toContain('positive change–5.0%');
        
    });

    it('should render condensed additional info heading and value', () => {
        const {container} = render(
            <ActivityGauge
                comparisonPercentage={40}
                comparisonValue={160009}
                periodOfTime="30 days"
                heading="New subscribers"
                id="new-subscribers"
                statusBadgeResult="reduction"
                statusBadgeStatus="positive"
                statusBadgeValue={4.99}
                value={156608}
                valuePercentage={50}
            />
        );

        expect(container.textContent).toContain('Prior 30 days');
        expect(container.textContent).toContain('160,009');

    });
});
