import React from 'react';
import {Search} from '../../search/src';

const Restrict = ({children}) => (
    <div style={{maxWidth: '500px', marginLeft: 'auto', marginRight: 'auto', padding: '2rem'}}>{children}</div>
);


const SearchExamples = () => (
    <Restrict>
        <Search label="Standard input" />
    </Restrict>
);

export {SearchExamples};
