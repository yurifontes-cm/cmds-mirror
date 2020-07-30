import React, {useEffect, useState} from 'react';
import {PageHeading} from '../components/PageHeading';
import {UsagePanel} from '../components/UsagePanel';
import {CalloutPanel} from '../components/CalloutPanel';
import {ContentList} from '../components/ContentList';

const DebugTypography = () => {
    useEffect(() => {
        document.title = `CMDS Website | Debug typography`;
    }, []);

    return (
        <div className="cmds-docs-writing-content-block cmds-docs-styled-links">
            <PageHeading title="Debug typography" introduction="Hey no one should see this page except us 😋" />
            <p>Well hello I am a paragraph</p>
            <div className="cmds-docs-stage-content-block">
                <CalloutPanel>
                    <h3 className="cmds-docs-callout-panel__heading">UI Services is:</h3>
                    <ContentList items={[<li>Christopher Wright</li>, <li>Ryan Yu</li>, <li>Georgie Cooke</li>]} />
                </CalloutPanel>
                <h2 className="cmds-docs-heading-size-large">
                    I am a h2 heading ideally should have medium vertical spacing?
                </h2>
                <p>
                    Just stole this shit from currency page. The heading above has class name{' '}
                    <code>cmds-docs-heading-size-large</code>
                </p>
                <p>We reference the work Microsoft has done in Windows for formatting currencies.</p>
                <p>
                    Below is a table of the countries that use the currencies we currently support, and how to format
                    the numbers, currency symbols, and currency codes (further information below) for each.
                </p>
                <p>
                    Spacing between currency symbol and number is important, and where it exists should be non-breaking.
                    Negative numbers can also be represented differently depending on country and language.
                </p>
            </div>
            <div className="cmds-docs-stage-content-block">
                <h3>I’m a h3 and in a stage content block</h3>
                <p>
                    The heading above this has some class name{' '}
                    <code>.cmds-docs-writing-content-block h3:not(.cmds-docs-callout-panel__heading)</code> that is
                    styled in the CSS and I have top spacing 32 and bottom spacing 20
                </p>
                <p>
                    Multiple countries use the $ symbol to identify their currency. This creates a situation where we
                    need to give customers globally the confidence they are paying in the currency they expect.
                </p>
                <p>
                    You bet <a href="#">I am a link!!</a> in a paragraph ok
                </p>
            </div>
            <div className="cmds-docs-usage-panel-wrapper">
                <UsagePanel type="correct">$0.10</UsagePanel>
                <UsagePanel type="incorrect">10¢</UsagePanel>
            </div>
            <div className="cmds-docs-stage-content-block">
                <p>Many currencies, like the Japanese yen, don’t have a minor component.</p>
                <h4>Good afternoon! I am a glorious h4</h4>
                <p>
                    It looks like the h4 above is styled with <code>.cmds-docs-writing-content-block h4</code>
                </p>
                <p>
                    Do you like the below list? It has <code>cmds-docs-writing-list</code> for the <code>ul</code> and{' '}
                    <code>cmds-docs-writing-list__item</code> for the list items
                </p>
                <ul className="cmds-docs-writing-list">
                    <li className="cmds-docs-writing-list__item">
                        Email credit costs can include values that are less than one unit of minor currency. For
                        example, values of less than 1 US cent.
                    </li>
                    <li className="cmds-docs-writing-list__item">
                        The width of the container is very small, and to represent the currency using its major
                        component would take up too much space.
                    </li>
                    <li className="cmds-docs-writing-list__item">
                        The individual credits cost so little, that using the minor currency increases readability due
                        to there being less numbers.
                    </li>
                </ul>
                <h3>Considerations is a h3</h3>
                <ul className="cmds-docs-writing-list">
                    <li className="cmds-docs-writing-list__item">Don't mix minor currency formatting with major.</li>
                    <li className="cmds-docs-writing-list__item">
                        In a list of prices, make sure to use the same number of significant figures.
                    </li>
                </ul>
            </div>
            <div className="cmds-docs-usage-panel-wrapper">
                <UsagePanel type="correct">
                    <p>
                        1.10¢
                        <br />
                        0.88¢
                        <br />
                        0.77¢
                    </p>
                </UsagePanel>
                <UsagePanel type="incorrect">
                    <p>
                        $0.011
                        <br />
                        $0.0088
                        <br />
                        0.77¢
                    </p>
                </UsagePanel>
            </div>
            <div className="cmds-docs-stage-content-block">
                <h2 className="cmds-docs-heading-size-large">h2 inside stage content block</h2>
                <p>
                    When including multiple currencies on the one page, start with the currency code, followed by a
                    non-breaking space, then the numerical amount with no currency symbol.
                </p>
            </div>
            <div className="cmds-docs-usage-panel-wrapper">
                <UsagePanel type="correct">
                    <p>
                        USD&nbsp;9
                        <br />
                        EUR&nbsp;9
                        <br />
                        AUD&nbsp;11
                    </p>
                </UsagePanel>
                <UsagePanel type="incorrect">
                    <p>
                        $9&nbsp;USD
                        <br />
                        €9&nbsp;EUR
                        <br />
                        $11&nbsp;AUD
                    </p>
                </UsagePanel>
            </div>
        </div>
    );
};

export {DebugTypography};
