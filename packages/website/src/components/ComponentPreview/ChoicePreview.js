import React, {Component} from 'react';
import {Choice} from '@cmds/choice';

const ChoicePreview = () => (
    <React.Fragment>
        <Choice
            defaultChecked={true}
            id="apple"
            label="Apples"
            name="fruit"
        />
        <Choice
            id="pear"
            label="Pears"
            name="fruit"
        />
    </React.Fragment>
);

export {ChoicePreview};
