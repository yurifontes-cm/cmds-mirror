import React, {useEffect, useState} from 'react';
import './Writing.css';
import {PageHeading} from '../../components/PageHeading';
import {UsagePanel} from '../../components/UsagePanel';

const BrandsCompaniesProducts = () => {
    useEffect(() => {
        document.title = `CMDS Website | Brands, companies, and products`;
    }, []);

    return (
        <div className="cmds-docs-writing-content-block cmds-docs-styled-links">
            <PageHeading
                title="Brands, companies, and products"
                introduction="Companies are singular, not plural. Refer to a company as “it”, not “they”. Likewise, use “has” and not “have”."
            />
            <div className="cmds-docs-usage-panel-wrapper">
                <UsagePanel type="correct">
                    Google has released a new algorithm today. It claims it’s the fastest yet.
                </UsagePanel>
                <UsagePanel type="incorrect">
                    Google have released a new algorithm today. They claim it’s the fastest yet.
                </UsagePanel>
            </div>
            <div className="cmds-docs-stage-content-block">
                <h2 className="cmds-docs-heading-size-large">Spelling and capitalization</h2>
                <p>
                    Try to spell the company name as the company itself spells it. There are exceptions when the company
                    uses:
                </p>
                <ul className="cmds-docs-writing-list">
                    <li className="cmds-docs-writing-list__item">All caps and isn’t an acronym/initalism.</li>
                    <li className="cmds-docs-writing-list__item">Punctuation that causes comprehension problems.</li>
                    <li className="cmds-docs-writing-list__item">
                        Spelling or punctuation that disrupts the flow of the sentence.
                    </li>
                </ul>
                <p>Do not use trademark (™) or registered trademark (®) symbols next to brands.</p>
            </div>
            <div className="cmds-docs-usage-panel-wrapper">
                <UsagePanel type="correct">Apple iPhone, Google Authenticator.</UsagePanel>
                <UsagePanel type="incorrect">Apple Iphone, google authenticator.</UsagePanel>
            </div>
            <div className="cmds-docs-usage-panel-wrapper">
                <UsagePanel type="correct">Yahoo, Gigabyte, NERV.</UsagePanel>
                <UsagePanel type="incorrect">Yahoo!, GIGABYTE, N.E.R.V.</UsagePanel>
            </div>
        </div>
    );
};

export {BrandsCompaniesProducts};
