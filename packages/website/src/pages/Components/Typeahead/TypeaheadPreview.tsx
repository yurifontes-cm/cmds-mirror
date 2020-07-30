import React, {Component} from 'react';
import {Typeahead} from '@cmds/typeahead';

const TypeaheadPreview = () => (
    <React.Fragment>
        <Typeahead
            id="Default"
            label="Default typeahead"
            hideLabel={false}
            onChange={(selected) => {
                console.log('you selected', selected);
            }}
            options={[
                {value: 'ryan', label: 'Ryan'},
                {value: 'chris', label: 'Chris'},
                {value: 'georgie', label: 'Georgie'},
            ]}
            placeholder="Select your name"
        />
    </React.Fragment>
);

export {TypeaheadPreview};
