import React from 'react';
import {Search} from '../../search/src';

const SearchExamples = () => (
    <div className="cmds-spacing--auto-large">
        <Search label="Standard input" />

        <Search label="Standard with placeholder"
            placeholder="with a placeholder"
        />

        <Search description="With a description"
            label="Standard with description"
        />

        <Search errorMessage="Error Uh oh! Spaghettio"
            isInvalid={true}
            label="Standard with error"
        />

        <Search disabled={true}
            placeholder="Disabled"
            label="Disabled"
        />
    </div>
);

export {SearchExamples};
