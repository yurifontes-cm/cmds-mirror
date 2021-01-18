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
                introduction={
                    <p>Each component in CMDS has its own interaction patterns, some of which are detailed in an <strong>Interactions</strong> section of each component’s documentation. These UI patterns serve as rules and guidelines for crafting the overall user experience.</p>
                }
            />
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">

                </div>
            </div>
        </div>
    );
};

export {Overview};
