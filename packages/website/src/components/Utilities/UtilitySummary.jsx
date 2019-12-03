import React, {Fragment} from 'react';
import {Codeblock} from '@cmds/codeblock';
import {Spacing} from '@cmds/spacing';

const UtilitySummary = ({title, description, selector}) => (
    <Fragment>
        <h2 className="doc-h2">{title}</h2>
        <Spacing outsideSize={selector ? 'base' : 'none'}>
            <p>{description}</p>
        </Spacing>
        {selector ? <Codeblock language="css">{`${selector}`}</Codeblock> : null }
    </Fragment>
);

export {UtilitySummary};
