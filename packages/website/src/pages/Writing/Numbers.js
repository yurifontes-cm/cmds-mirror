import React, {useEffect, useState} from 'react';
import {PageHeading} from '../../components/PageHeading';
import {UsagePanel} from '../../components/UsagePanel';

const Numbers = () => {
    useEffect(() => {
        document.title = `CMDS Website | Numbers`;
    }, []);

    return (
        <div className="cmds-docs-styled-links">
            <PageHeading
                title="Numbers"
                introduction="If you are describing a value that can change, always use numerals instead of words."
            />
            <div className="cmds-docs-typography">
                <div className="cmds-docs-usage-panel-wrapper">
                    <UsagePanel type="correct">You have 2 unfinished tasks.</UsagePanel>
                    <UsagePanel type="incorrect">You have two unfinished tasks.</UsagePanel>
                </div>
                <h2>Static values</h2>
                <p>If the value never changes, use words for values below 10.</p>
                <div className="cmds-docs-usage-panel-wrapper">
                    <UsagePanel type="correct">There are two steps to complete.</UsagePanel>
                    <UsagePanel type="incorrect">There are 2 steps to complete.</UsagePanel>
                </div>
                <h2>Values that are four digits or longer</h2>
                <p>When using values four digits or longer in length, comma delineate.</p>
                <ul>
                    <li>200</li>
                    <li>1,567</li>
                    <li>2,523,908</li>
                </ul>
                <h2>Decimal places</h2>
                <p>Format to one decimal place.</p>
                <div className="cmds-docs-usage-panel-wrapper">
                    <UsagePanel type="correct">
                        <ul>
                            <li>39.1%</li>
                            <li>25.1</li>
                            <li>429.57</li>
                        </ul>
                    </UsagePanel>
                    <UsagePanel type="incorrect">
                        <ul>
                            <li>39.10%</li>
                            <li>25.132</li>
                            <li>429.6</li>
                        </ul>
                    </UsagePanel>
                </div>
            </div>
        </div>
    );
};

export {Numbers};
