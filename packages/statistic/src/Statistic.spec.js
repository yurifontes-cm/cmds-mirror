import {render, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import React from 'react';
import {Statistic} from './Statistic';

/**
 * TESTS
 * it should show an empty state if isEmpty is true
 * it should accept a statistic as a percentage
 * it should show whole number if false
 * it should accept a label
 * it should accept a description of a label
 * it should accept the different types of status badge: growth, neutral, reduction
 * it should show the status badge result suggestion: 'empty', 'negative', 'neutral', 'positive'
 * it should round up the status badge value to one decimal place
 * it should render the supplementary label
 * it should render the supplementary value
 * it should render the value
 * it should render in its empty state if value isn't provided
 */
describe('Statistic', () => {
    it('should render with empty state if isEmpty is true', () => {
        const {container} = render(<Statistic id="empty-value" isEmpty={true} />);

        expect(container.querySelector('.cmds-statistic__value').textContent).toEqual('No results at this time—');
    });
    it('should render with value', () => {
        const {container} = render(
            <Statistic
                id="value"
                isValuePercentage={false}
                label="Emails sent"
            />
        );

        expect(container.querySelector('.cmds-statistic__value')).toBeTruthy();
    });
    it('should render with supplementary label', () => {
        const {container} = render(
            <Statistic
                id="supp-label"
                isValuePercentage={true}
                label="Emails sent"
                supplementaryText={<React.Fragment>some emails</React.Fragment>}
                value={22}
            />
        );

        expect(container.querySelector('.cmds-statistic__label').textContent).toEqual('Metric for: Emails sent');
    });
    it('should render with label description', () => {
        const numberWithCommas = (num) => Number(num).toLocaleString();

        const convertToDecimal = (num, decCount) => {
            return Number(num.toFixed(decCount));
        };

        const {container} = render(
            <Statistic
                id="label-desc"
                isValuePercentage={true}
                label="Emails sent"
                labelDescription="The number of emails that were successfully sent"
                supplementaryText={<React.Fragment>{numberWithCommas(convertToDecimal(489))} emails</React.Fragment>}
                value={22}
            />
        );

        expect(container.querySelector('.cmds-statistic__supplementary-label').textContent).toEqual('489 emails');
    })
});
