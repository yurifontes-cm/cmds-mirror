import React from 'react';
import {Checkbox} from '../../checkbox/src';

import '../src/Checkbox.scss';

const CheckboxExamples = () => (
    <React.Fragment>
        <h2 className="cmds-heading-title">Default</h2>
        <Checkbox
            id="book-copy"
            label="Please send me a copy of the book"
        />
        <h2 className="cmds-heading-title">Disabled</h2>
        <Checkbox
            disabled={true}
            id="disabled"
            label="Disabled checkbox"
        />
        <h2 className="cmds-heading-title">Pre-checked</h2>
        <Checkbox
            defaultChecked={true}
            id="checked"
            label="Pre-checked checkbox"
        />
        <h2 className="cmds-heading-title">Disabled and checked</h2>
        <Checkbox
            checked={true}
            disabled={true}
            id="checked"
            label="Bring me tacos"
        />
        <h2 className="cmds-heading-title">Invalid with error message</h2>
        <Checkbox
            errorMessage="Sorry, but that is not a valid move in Chess"
            id="invalid"
            isInvalid={true}
            label="You cannot do that"
        />
        <h2 className="cmds-heading-title">With description</h2>
        <Checkbox
            description="A hauntingly beautiful flavour that will melt in your mouth"
            id="description"
            label="Chocolate"
        />
    </React.Fragment>
);

export {CheckboxExamples};
