import React from 'react';
import {Spacing} from '@cmds/spacing';

const TableGuidelines = (data) => {
    return (
        <Spacing childrenSize="base">
            <p>A Table is most commonly used to display data, which can be in the form of text, links, and icons. The icons may perform actions when clicked, or open an <a href="/#/overflow-menu/">Overflow menu</a>. The Table should never contain images.</p>
            <p>All content in a Table must be visible at all times, with the exception of:</p>
            <ul>
                <li>Overflow menus triggered by content in the Table</li>
                <li><a href="/#/tooltip/">Tooltips</a> triggered by content in the Table</li>
                <li>hidden table headings</li>
            </ul>
            <p>Content in a Table should never appear on hover.</p>
        </Spacing>
    );
};

export {TableGuidelines};