import React from 'react';
import {Typeahead} from '@cmds/typeahead';

const DialogTypeaheadExample = () => (
    <Typeahead
        label="Select the custom fields you want to export"
        id="custom-fields-export"
        isMulti={true}
        onChange={(selected) => {
            console.log('you selected', selected);
        }}
        options={[
            {value: '1', label: 'Name'},
            {value: '2', label: 'Email address'},
            {value: '3', label: 'DOB'},
            {value: '4', label: 'Date added'},
            {value: '5', label: 'Favorite food'},
            {value: '6', label: 'City'},
            {value: '7', label: 'Post code'},
            {value: '8', label: 'Country'},
            {value: '9', label: 'Special'},
        ]}
        placeholder="Select or type to search"
    />
);

export {DialogTypeaheadExample};