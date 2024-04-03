import React, {Component} from 'react';
import {Typeahead} from '@cmds/typeahead';

const TypeaheadPreview = () => (
    <React.Fragment>
        <Typeahead
            id="preview-example"
            label="Default typeahead"
            hideLabel={false}
            onChange={(selected) => {
                console.log('you selected', selected);
            }}
            options={[
                {value: 'sam', label: 'Sam'},
                {value: 'chris', label: 'Chris'},
                {value: 'georgie', label: 'Georgie'},
                {value: 'ryan', label: 'Ryan'},
            ]}
            placeholder="Select your name"
        />
    </React.Fragment>
);

export {TypeaheadPreview};
