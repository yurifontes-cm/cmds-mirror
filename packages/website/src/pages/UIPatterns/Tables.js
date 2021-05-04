import React, {useEffect, useState} from 'react';
import {PageHeading} from '../../components/PageHeading';
import {HeadingWithLink} from '../../components/HeadingLink';
import {Spacing} from '@cmds/spacing';

const Tables = () => {
    useEffect(() => {
        document.title = `CMDS Website | UI Patterns – Tables`;
    }, []);

    return (
        <div className="cmds-docs-styled-links">
            <PageHeading
                title="Tables"
                introduction={
                    <p>
                        Tables are used to display user data and provide a way of organising the data. Content in the table
                        can include text, links, icons, and menus with actions.
                    </p>
                }
            />
            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography">
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Placement</h2>}
                        id="table-placement"
                    />
                    <p></p>
                </div>
            </div>
        </div>
    );
};

export {Tables};
