import React, {Fragment} from 'react';
import {CodeBlock} from '../CodeBlock';

const UtilitySummary = ({title, description, selector}) => (
    <Fragment>
        <h2 className="doc-h2">{title}</h2>
        <p>{description}</p>
        {selector ? <CodeBlock>{`${selector}`}</CodeBlock> : null }
    </Fragment>
);

export {UtilitySummary};
