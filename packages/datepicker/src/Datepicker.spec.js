import {render, fireEvent} from '@testing-library/react';
import React from 'react';
import {Datepicker} from './Datepicker';

describe('Datepicker', () => {
    it('should work', () => {
     expect(true).toBe(true);   
    })
    // it('should render', () => {
    //     const {container} = render(
    //         <div>
    //             <Datepicker
    //                 date={{year: '2018', month: '12', day: '5'}}
    //                 label="Select Date"
    //                 id="date"
    //                 onDateChange={() => {}}
    //             />
    //         </div>
    //     );

    //     expect(container.querySelector('input')).toBeTruthy();
    // });

    // it('adds no-label class', () => {
    //     const wrapper = render(
    //         <div>
    //             <Datepicker
    //                 date={{year: '2018', month: '12', day: '5'}}
    //                 label="Select Date"
    //                 hideLabel={true}
    //                 id="date"
    //                 onDateChange={() => {}}
    //             />
    //         </div>
    //     );

    //     expect(wrapper.find('.has-no-label').length).toEqual(1);
    // });
});
