import React from 'react';
import {BarChart} from './BarChart';
import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';


describe('BarChart', () => {
    it('should render', () => {
        const {container} = render(
            <BarChart
                data={[
                    {
                        id: 'a',
                        maxValue: 100,
                        value: 90,
                    },
                    {
                        id: 'b',
                        maxValue: 1000,
                        value: 800,
                    },
                    {
                        id: 'c',
                        maxValue: 100,
                        value: 5,
                    },
                    {
                        id: 'd',
                        maxValue: 100,
                        value: 23,
                    },
                ]}
            />
        );

        expect(container).toBeTruthy();
    });
});
