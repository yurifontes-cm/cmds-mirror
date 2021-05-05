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
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">States</h2>}
                        id="states"
                    />
                    <p></p>
                    <HeadingWithLink
                        component={<h3>Navigating data states</h3>}
                        id="navigating-data-states"
                    />
                    <p></p>
                    <HeadingWithLink
                        component={<h3>Empty states</h3>}
                        id="empty-states"
                    />
                    <p></p>
                    <HeadingWithLink
                        component={<h3>Loading states</h3>}
                        id="loading-states"
                    />
                    <p></p>
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Behaviour</h2>}
                        id="states"
                    />
                    <p></p>
                    <HeadingWithLink
                        component={<h3>Select / Deselect behavior</h3>}
                        id="select-deselect"
                    />
                    <p></p>
                    <HeadingWithLink
                        component={<h3>Multiple row select</h3>}
                        id="row-selection"
                    />
                    <p></p>
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Row content</h2>}
                        id="row-content"
                    />
                    <p></p>
                    <HeadingWithLink
                        component={<h3>Data density</h3>}
                        id="data-density"
                    />
                    <p></p>
                    <HeadingWithLink
                        component={<h3>Table headers</h3>}
                        id="table-headers"
                    />
                    <p></p>
                    <HeadingWithLink
                        component={<h3>Alignment of data</h3>}
                        id="alignment"
                    />
                    <p></p>
                    <HeadingWithLink
                        component={<h3>Data formats</h3>}
                        id="data-formats"
                    />
                    <p></p>
                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Actions</h2>}
                        id="actions"
                    />
                    <p></p>
                    <HeadingWithLink
                        component={<h3>Action confirmation</h3>}
                        id="action-confirmation"
                    />
                    <p></p>
                    <HeadingWithLink
                        component={<h3>Action feedback</h3>}
                        id="action-feedback"
                    />
                    <p></p>
                    <HeadingWithLink
                        component={<h3>Bulk actions</h3>}
                        id="bulk-actions"
                    />
                    <p></p>
                </div>
            </div>
        </div>
    );
};

export {Tables};
