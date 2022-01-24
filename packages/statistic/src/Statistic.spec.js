import {render, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import React from 'react';
import {Statistic} from './Statistic';

describe('Statistic', () => {
    it('should render with empty state if isEmpty is true', () => {
        const {container} = render(<Statistic id="empty-value" isEmpty={true} />);

        expect(container.querySelector('.cmds-statistic__value').textContent).toEqual('—');
    });
    it('should render with empty state if isEmpty is true and value is specified', () => {
        const {container} = render(<Statistic id="empty-value" isEmpty={true} value="100" />);

        expect(container.querySelector('.cmds-statistic__value').textContent).toEqual('—');
    });
    it('should render with 0 when isEmpty is false and no value specified', () => {
        const {container} = render(
            <Statistic
                id="no-value"
                title="Emails sent"
            />
        );

        expect(container.querySelector('.cmds-statistic__value').textContent).toEqual('0');
    });
    it('should render with value as string', () => {
        const {container} = render(
            <Statistic
                id="value"
                title="Emails sent"
                value="50%"
            />
        );

        expect(container.querySelector('.cmds-statistic__value').textContent).toEqual('50%');
    });
    it('should render with value computed from function', () => {
        const num = 354855.99999;
        const getStatisticValue = (value) => Number(value).toLocaleString();

        const {container} = render(
            <Statistic
                id="value"
                value={getStatisticValue(num)}
                title="Emails sent"
            />
        );

        expect(container.querySelector('.cmds-statistic__value').textContent).toEqual('354,856');
    });
    it('should render with title', () => {
        const {container} = render(
            <Statistic
                id="title"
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
                title="Emails sent"
                description={<React.Fragment>{numberWithCommas(convertToDecimal(489))} emails</React.Fragment>}
                value={22}
            />
        );

        expect(container.querySelector('.cmds-statistic__description').textContent).toEqual('489 emails');
    })
    it('should render indicator if supplied', () => {
        const {container} = render(
            <Statistic
                id="indicator"
                indicatorColor="red"
                title="Emails sent"
            />
        );

        expect(container.querySelector('.cmds-statistic__indicator').toBeInTheDocument);
    });
    it('should not render indicator if not supplied', () => {
        const {container} = render(
            <Statistic
                id="no-indicator"
                title="Emails sent"
            />
        );

        expect(container.querySelector('.cmds-statistic__indicator')).toBeFalsy();
    });
});
