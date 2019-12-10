import React, {Component} from 'react';
import {Select} from '@cmds/select';

const SelectPreview = () => (
    <React.Fragment>
        <Select
            id="beatles"
            label="Choose a Beatles song"
        >
            <option>Eleanor Rigby</option>
            <option>Love Me Do</option>
            <option>Paperback Writer</option>
            <option>Something</option>
            <option>Yellow Submarine</option>
            <option>Yesterday</option>
        </Select>
    </React.Fragment>
);

export {SelectPreview};
