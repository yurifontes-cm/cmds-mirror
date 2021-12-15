import {render, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import React from 'react';
import {Statistic} from './Statistic';

describe('Statistic', () => {
    it('should render with empty state if isEmpty is true', () => {
        const {container} = render(<Statistic id="empty-value" isEmpty={true} />);

        expect(container.querySelector('.cmds-statistic__value').textContent).toEqual('—');
    });
    it('should render with value', () => {
        const {container} = render(
            <Statistic
                id="value"
                isValuePercentage={false}
                title="Emails sent"
            />
        );

        expect(container.querySelector('.cmds-statistic__value')).toBeTruthy();
    });
    it('should render with description', () => {
        const {container} = render(
            <Statistic
                id="supp-label"
                isValuePercentage={true}
                title="Emails sent"
                description={<React.Fragment>some emails</React.Fragment>}
                value={22}
            />
        );

        expect(container.querySelector('.cmds-statistic__title').textContent).toEqual('Emails sent');
    });
    it('should render with description', () => {
        const numberWithCommas = (num) => Number(num).toLocaleString();

        const convertToDecimal = (num, decCount) => {
            return Number(num.toFixed(decCount));
        };

        const {container} = render(
            <Statistic
                id="desc"
                isValuePercentage={true}
                title="Emails sent"
                description={<React.Fragment>{numberWithCommas(convertToDecimal(489))} emails</React.Fragment>}
                value={22}
            />
        );

        expect(container.querySelector('.cmds-statistic__description').textContent).toEqual('489 emails');
    })
});
