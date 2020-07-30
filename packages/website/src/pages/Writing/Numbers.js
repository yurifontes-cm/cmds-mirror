import React, {useEffect, useState} from 'react';
import './Writing.css';
import {PageHeading} from '../../components/PageHeading';
import {UsagePanel} from '../../components/UsagePanel';

const Numbers = () => {
    useEffect(() => {
        document.title = `CMDS Website | Numbers`;
    }, []);

    return (
        <div className="cmds-docs-writing-content-block cmds-docs-styled-links">
            <PageHeading
                title="Numbers"
                introduction="If you are describing a value that can change, always use numerals instead of words."
            />
            <div className="cmds-docs-usage-panel-wrapper">
                <UsagePanel type="correct">You have 2 unfinished tasks.</UsagePanel>
                <UsagePanel type="incorrect">You have two unfinished tasks.</UsagePanel>
            </div>
            <div className="cmds-docs-stage-content-block">
                <h2 className="cmds-docs-heading-size-large">Static values</h2>
                <p>If the value never changes, use words for values below 10.</p>
            </div>
            <div className="cmds-docs-usage-panel-wrapper">
                <UsagePanel type="correct">There are two steps to complete.</UsagePanel>
                <UsagePanel type="incorrect">There are 2 steps to complete.</UsagePanel>
            </div>
            <div className="cmds-docs-stage-content-block">
                <h2 className="cmds-docs-heading-size-large">Values that are four digits or longer</h2>
                <p>When using values four digits or longer in length, comma delineate.</p>
            </div>
            <ul className="cmds-docs-writing-list">
                <li className="cmds-docs-writing-list__item">200</li>
                <li className="cmds-docs-writing-list__item">1,567</li>
                <li className="cmds-docs-writing-list__item">2,523,908</li>
            </ul>
        </div>
    );
};

export {Numbers};
