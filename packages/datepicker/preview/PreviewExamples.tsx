import React, {Component} from 'react';
import {DateRangePicker} from '../src/DateRangePicker';
import {Datepicker} from '../src/Datepicker';

const DatepickerApp = () => {
    const onDateChange = (dateObj) => {
        console.log('Date returned: ', dateObj);
    };

    return (
        <div className="cmds-g-layout-grouping">
            <Datepicker
                date={{year: '2018', month: '12', day: '5'}}
                label="Select Date"
                id="date"
                onDateChange={onDateChange}
            />
        </div>
    );
};

const MyWorkingComponent = () => <DatepickerApp />;

const SingleRangedCalendar = () => {
    const onDateChange = (dateObj) => {
        console.log('Date range: ', dateObj);
        console.log('Day from jsDate:', dateObj.jsDate.getDate());
    };

    return (
        <div>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>

            <div className="cmds-g-layout-grouping" style={{alignItems: 'start', margin: '30px 0'}}>
                <Datepicker
                    date={{year: '2018', month: '11', day: '5'}} // date prop must be provided so give today's date at least
                    isDateBlank={true}
                    validateErrorMessage="Formatting error"
                    label="Start Date"
                    id="start-date"
                    onDateChange={onDateChange}
                />
                <Datepicker
                    date={{year: '2018', month: '12', day: '8'}}
                    validateErrorMessage="Formatting error"
                    label="End Date"
                    id="end-date"
                    onDateChange={onDateChange}
                />
            </div>

            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
            <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quaerat quisquam magnam, repudiandae incidunt
                nemo atque, distinctio natus modi officia ipsa temporibus consectetur accusamus ab quibusdam, ad omnis.
                Laborum, mollitia reiciendis.
            </p>
        </div>
    );
};

const DisableDates = () => {
    const onDateChange = (dateObj) => {
        console.log('Date returned: ', dateObj);
    };

    return (
        <div className="cmds-g-layout-grouping" style={{alignItems: 'start'}}>
            <Datepicker
                date={{year: '2018', month: '11', day: '30'}}
                label="Select Start Date"
                id="start-date"
                disableDates={{
                    past: {year: '2018', month: '11', day: '26'},
                    future: {year: '2018', month: '12', day: '10'},
                }}
                onDateChange={onDateChange}
                validateErrorMessage="Formatting error"
            />
            <Datepicker
                date={{year: '2018', month: '11', day: '30'}}
                label="Select End Date"
                id="end-date"
                onDateChange={onDateChange}
                validateErrorMessage="Formatting error"
            />
        </div>
    );
};

const ClearInputField = () => {
    const onDateChange = (dateObj) => {
        console.log('Date returned: ', dateObj);
    };

    return (
        <div className="cmds-g-layout-grouping">
            <Datepicker
                date={{year: '2018', month: '12', day: '5'}}
                label="Select Date"
                id="date"
                isClearable={true}
                onDateChange={onDateChange}
                validateErrorMessage="Formatting error"
            />
        </div>
    );
};

const ClearNoLabel = () => {
    const onDateChange = (dateObj) => {
        console.log('Date returned: ', dateObj);
    };

    return (
        <div className="cmds-g-layout-grouping">
            <Datepicker
                date={{year: '2018', month: '12', day: '5'}}
                label="Select Date"
                hideLabel={true}
                id="date"
                isClearable={true}
                onDateChange={onDateChange}
            />
        </div>
    );
};

const examples = [
    {
        name: 'Single Calendar',
        category: 'Default',
        component: MyWorkingComponent,
    },
    {
        name: 'Single Ranged Calendar',
        category: 'Default',
        component: SingleRangedCalendar,
    },
    {
        name: 'Disable past/future dates',
        category: 'Default',
        component: DisableDates,
    },
    {
        name: 'Clear input field',
        category: 'Default',
        component: ClearInputField,
    },
    {
        name: 'Clear button with no label',
        category: 'Default',
        component: ClearNoLabel,
    },
];

export {examples};
