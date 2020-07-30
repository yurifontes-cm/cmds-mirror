import React, {useEffect, useState} from 'react';
import './Writing.css';
import {PageHeading} from '../../components/PageHeading';
import {UsagePanel} from '../../components/UsagePanel';

const AcronymsInitialisms = () => {
    useEffect(() => {
        document.title = `CMDS Website | Acronyms and initialisms`;
    }, []);

    return (
        <div className="cmds-docs-writing-content-block cmds-docs-styled-links">
            <PageHeading
                title="Acronyms and initialisms"
                introduction="Acronyms and initalisms are in all caps, with no periods."
            />
            <div className="cmds-docs-usage-panel-wrapper">
                <UsagePanel type="correct">Campaign Monitor is an ESP.</UsagePanel>
                <UsagePanel type="incorrect">Campaign Monitor is an E.S.P.</UsagePanel>
            </div>
            <div className="cmds-docs-stage-content-block">
                <p>
                    If the acronym or initialism begins with a vowel, whether you prefix it with a or an depends on
                    pronunciation.
                </p>
                <ul className="cmds-docs-writing-list">
                    <li className="cmds-docs-writing-list__item">An ESP</li>
                    <li className="cmds-docs-writing-list__item">An IP</li>
                    <li className="cmds-docs-writing-list__item">A URL</li>
                </ul>
            </div>
        </div>
    );
};

export {AcronymsInitialisms};
