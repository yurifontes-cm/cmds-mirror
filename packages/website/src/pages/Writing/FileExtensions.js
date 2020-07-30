import React from 'react';
import './Writing.css';
import {PageHeading} from '../../components/PageHeading';
import {UsagePanel} from '../../components/UsagePanel';


const FileExtensions = () => {
    return (
        <div className="cmds-docs-writing-content-block cmds-docs-styled-links">
            <PageHeading title="File extensions" introduction="File extensions are in all caps, with no periods." />
            <div className="cmds-docs-usage-panel-wrapper">
                <UsagePanel type="correct">
                    GIF, PNG, XLS, CSV.
                </UsagePanel>
                <UsagePanel type="incorrect">
                    .gif, png, Xls, C.S.V.
                </UsagePanel>
            </div>
        </div>
    )
}

export {FileExtensions};