import React, {useEffect, useState} from 'react';
import {PageHeading} from '../../components/PageHeading';

const Overview = () => {
    useEffect(() => {
        document.title = `CMDS Website | UI Patterns Overview`;
    }, []);

    return (
        <div className="cmds-docs-styled-links">
            <PageHeading
                title="UI Patterns"
                introduction="We love them!"
            />
            <div className="cmds-docs-typography">
            </div>
        </div>
    );
};

export {Overview};
