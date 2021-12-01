import React from 'react';
import {Spacing} from '@cmds/spacing';

const DefaultValue = ({value}) => {
    return (
        <Spacing top="small">
            <p>
                Default value: <code>{value}</code>
            </p>
        </Spacing>
    );
};

export {DefaultValue};