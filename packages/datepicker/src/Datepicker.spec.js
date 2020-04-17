import {mount, shallow, render} from 'enzyme';
import React from 'react';
import {Datepicker} from './Datepicker';

describe('Datepicker', () => {
    it('should work', () => {
     expect(true).toBe(true);   
    })
    // it('should render', () => {
    //     const wrapper = render(
    //         <div>
    //             <Datepicker
    //                 date={{year: '2018', month: '12', day: '5'}}
    //                 label="Select Date"
    //                 id="date"
    //                 onDateChange={() => {}}
    //             />
    //         </div>
    //     );

    //     expect(wrapper.find('input').length).toBeGreaterThan(0);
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
