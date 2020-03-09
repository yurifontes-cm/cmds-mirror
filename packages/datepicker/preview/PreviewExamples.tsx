import React, {Component, useState} from 'react';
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
            {/* <p>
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
            </p> */}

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
                    isDateBlank={true}
                    validateErrorMessage="Formatting error"
                    label="End Date"
                    id="end-date"
                    onDateChange={onDateChange}
                />
            </div>
            {/* 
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
            </p> */}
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
                date={{year: '2018', month: '11', day: '28'}}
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

const ErrorMsg = () => {
    const startDateObj = {year: '2018', month: '11', day: '28'};
    const startDateId = 'start-date';
    const [startDateError, isStartDateError] = useState(false);

    const endDateObj = {year: '2018', month: '12', day: '8'};
    const endDateId = 'end-date';
    const [endDateError, isEndDateError] = useState(false);

    const [errorMsg, setErrorMsg] = useState('There is an error.');
    const [startDateJs, setStartDateJs] = useState(
        new Date(`${startDateObj.year}-${startDateObj.month}-${startDateObj.day}`)
    );
    const [endDateJs, setEndDateJs] = useState(new Date(`${endDateObj.year}-${endDateObj.month}-${endDateObj.day}`));

    const checkDateOrder = (sDate, eDate) => {
        if (sDate > eDate) return false;

        return true;
    };

    const onDateChange = (dateObj) => {
        console.log('Date returned: ', dateObj);

        if (dateObj.id === startDateId) {
            setStartDateJs(dateObj.jsDate);

            if (!checkDateOrder(dateObj.jsDate, endDateJs)) {
                setErrorMsg('Start date should be earlier than end date');
                isStartDateError(true);
                isEndDateError(false);
                return;
            }
        }

        if (dateObj.id === endDateId) {
            setEndDateJs(dateObj.jsDate);

            if (!checkDateOrder(startDateJs, dateObj.jsDate)) {
                setErrorMsg('End date should be later than start date');
                isEndDateError(true);
                isStartDateError(false);
                return;
            }
        }

        if (dateObj.errorCode === 'futureOutOfDate') {
            setErrorMsg('The date is out of the future date');

            if (dateObj.id === startDateId) {
                isStartDateError(true);
                isEndDateError(false);
            }

            if (dateObj.id === endDateId) {
                isStartDateError(false);
                isEndDateError(true);
            }

            return;
        }

        if (dateObj.errorCode === 'pastOutOfDate') {
            setErrorMsg('The date is out of the past date');
            isEndDateError(true);

            if (dateObj.id === startDateId) {
                isStartDateError(true);
                isEndDateError(false);
            }

            if (dateObj.id === endDateId) {
                isStartDateError(false);
                isEndDateError(true);
            }

            return;
        }

        if (dateObj.errorCode === 'error') {
            setErrorMsg('There is an error.');

            if (dateObj.id === startDateId) {
                isStartDateError(true);
                isEndDateError(false);
            }

            if (dateObj.id === endDateId) {
                isStartDateError(false);
                isEndDateError(true);
            }

            return;
        }

        // if no error, reset the error message and flag
        setErrorMsg('');
        isStartDateError(false);
        isEndDateError(false);
    };

    return (
        <div className="cmds-g-layout-grouping" style={{alignItems: 'start', margin: '30px 0'}}>
            <Datepicker
                date={startDateObj} // date prop must be provided so give today's date at least
                validateErrorMessage={errorMsg}
                label="Start Date"
                id={startDateId}
                onDateChange={onDateChange}
                isDateError={startDateError}
                isClearable={true}
            />
            <Datepicker
                date={endDateObj}
                disableDates={{
                    past: {year: '2018', month: '11', day: '26'},
                    future: {year: '2018', month: '12', day: '20'},
                }}
                validateErrorMessage={errorMsg}
                label="End Date"
                id={endDateId}
                onDateChange={onDateChange}
                isDateError={endDateError}
                isClearable={true}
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
    {
        name: 'Error message',
        category: 'Default',
        component: ErrorMsg,
    },
];

export {examples};
