import React from 'react';
import {ActivityGauge} from './ActivityGauge';
import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import {StatusBadge} from '@cmds/status-badge';

describe('ActivityGauge', () => {

    it('should render (default with heading)', () => {
        const {container} = render(
            <ActivityGauge
                comparisonDataA={{value: 0, percentage: 0}}
                comparisonDataB={{value: 0, percentage: 0}}
                heading="Heading text"
            />
        );

        expect(screen.getByRole('heading')).toHaveTextContent('Metrics for: Heading text');
    });

    it('should render percentage', () => {
        const {container} = render(
            <ActivityGauge
                comparisonDataA={{value: 0, percentage: 50}}
                comparisonDataB={{value: 0, percentage: 0}}
            />
        );

        expect(screen.getByText('50%')).toBeTruthy();
    });

    it('should render status badge', () => {
        const {container} = render(
            <ActivityGauge
                comparisonDataA={{value: 156608, percentage: 50}}
                comparisonDataB={{value: 160009, percentage: 40}}
                periodOfTime="30 days"
                heading="New subscribers"
                id="new-subscribers"
                statusBadgeSlot={
                    <StatusBadge
                        badgeValue={4.99}
                        result="reduction"
                        status="positive"
                    />
                }
            />
        );

        expect(container.textContent).toContain('positive change–5.0%');

    });

    it('should render condensed additional info heading and value', () => {
        const {container} = render(
            <ActivityGauge
                comparisonDataA={{value: 156608, percentage: 50}}
                comparisonDataB={{value: 160009, percentage: 40}}
                periodOfTime="30 days"
                heading="New subscribers"
                id="new-subscribers"
                statusBadgeSlot={
                    <StatusBadge
                        badgeValue={4.99}
                        result="reduction"
                        status="positive"
                    />
                }
            />
        );

        expect(container.textContent).toContain('Prior 30 days');
        expect(container.textContent).toContain('160,009');

    });
});
