import React, {useEffect, useState} from 'react';
import {PageHeading} from '../../components/PageHeading';
import {UsagePanel} from '../../components/UsagePanel';
import {CalloutPanel} from '../../components/CalloutPanel';
import {ContentList} from '../../components/ContentList';
import {Table, Tr, Th, Td} from '../../components/Table';
import {Spacing} from '@cmds/spacing';
import creditsPrice from './credits-price.png';

const Currency = () => {
    useEffect(() => {
        document.title = `CMDS Website | Currency`;
    }, []);

    return (
        <div className="cmds-docs-writing-content-block cmds-docs-styled-links">
            <PageHeading
                title="Currency"
                introduction="Campaign Monitor supports six currencies. How you format these currencies, including spacing, digit grouping, and how negative numbers are represented, can change depending on region, country, and whether or not multiple languages are spoken within a country. It can also change depending on where you are referring to the currency."
            />
            <div className="cmds-docs-stage-content-block">
                <CalloutPanel>
                    <h3 className="cmds-docs-callout-panel__heading">Campaign Monitor supports six currencies:</h3>
                    <ContentList
                        items={[
                            <li>Australian dollars (AUD)</li>,
                            <li>Canadian dollars (CAD)</li>,
                            <li>Euros (EUR)</li>,
                            <li>New Zealand dollars (NZD)</li>,
                            <li>Pound sterling (GBP)</li>,
                            <li>US dollars (USD)</li>,
                        ]}
                    />
                </CalloutPanel>
                <Spacing top="medium">
                    <h2 className="cmds-docs-heading-size-large">Currency formatting</h2>
                </Spacing>
                <p>We reference the work Microsoft has done in Windows for formatting currencies.</p>
                <p>
                    Below is a table of the countries that use the currencies we currently support, and how to format
                    the numbers, currency symbols, and currency codes (further information below) for each.
                </p>
                <p>
                    Spacing between currency symbol and number is important, and where it exists should be non-breaking.
                    Negative numbers can also be represented differently depending on country and language.
                </p>
                <p className="cmds-spacing--auto-large cmds-spacing--outer-3x-large">
                    Countries that have multiple formats depending on language include Canada, Cyprus, and Luxembourg.
                </p>
            </div>
            <Table>
                <thead>
                    <Tr>
                        <Th>Country</Th>
                        <Th>Major currency symbol</Th>
                        <Th>Digit grouping and currency symbol placement</Th>
                        <Th>Negative currency format</Th>
                    </Tr>
                </thead>
                <tbody>
                    <Tr>
                        <Td>United States of America</Td>
                        <Td>$</Td>
                        <Td>$123,456,789.01</Td>
                        <Td>-$1.01</Td>
                    </Tr>
                    <Tr>
                        <Td>Australia</Td>
                        <Td>$</Td>
                        <Td>AU$123,456,789.01</Td>
                        <Td>-AU$1.01</Td>
                    </Tr>
                    <Tr>
                        <Td>Canada</Td>
                        <Td>$</Td>
                        <Td>CA$123,456,789.01</Td>
                        <Td>-CA$1.01</Td>
                    </Tr>
                    <Tr>
                        <Td>Canada (French)</Td>
                        <Td>$</Td>
                        <Td>123&nbsp;456&nbsp;789,01&nbsp;$&nbsp;CA</Td>
                        <Td>(1,01&nbsp;$&nbsp;CA)</Td>
                    </Tr>
                    <Tr>
                        <Td>New Zealand</Td>
                        <Td>$</Td>
                        <Td>NZ$123,456,789.01</Td>
                        <Td>-NZ$1.01</Td>
                    </Tr>
                    <Tr>
                        <Td>
                            Andorra
                            <br />
                            Cyprus (Greek)
                            <br />
                            Germany
                            <br />
                            Greece
                            <br />
                            Italy
                            <br />
                            Belgium
                            <br />
                            Luxembourg (French, German)
                            <br />
                            Montenegro
                            <br />
                            Netherlands
                            <br />
                            San Marino
                            <br />
                            Slovakia
                            <br />
                            Slovenia
                            <br />
                            Spain
                            <br />
                            Vatican City
                        </Td>
                        <Td>€</Td>
                        <Td>123.456.789,01&nbsp;€</Td>
                        <Td>-1,01&nbsp;€</Td>
                    </Tr>
                    <Tr>
                        <Td>Austria</Td>
                        <Td>€</Td>
                        <Td>€&nbsp;123.456.789,01</Td>
                        <Td>-€&nbsp;1,01</Td>
                    </Tr>
                    <Tr>
                        <Td>Cyprus (Turkish)</Td>
                        <Td>€</Td>
                        <Td>€123.456.789,01</Td>
                        <Td>-€1,01</Td>
                    </Tr>
                    <Tr>
                        <Td>
                            Estonia
                            <br />
                            Finland
                            <br />
                            France
                            <br />
                            Kosovo
                            <br />
                            Latvia
                            <br />
                            Lithuania
                            <br />
                            Luxembourg (Luxembourgish)
                            <br />
                            Monaco
                            <br />
                            Portugal
                        </Td>
                        <Td>€</Td>
                        <Td>123&nbsp;456&nbsp;789,01&nbsp;€</Td>
                        <Td>-1,01&nbsp;€</Td>
                    </Tr>
                    <Tr>
                        <Td>
                            Ireland
                            <br />
                            Malta
                        </Td>
                        <Td>€</Td>
                        <Td>€123,456,789.01</Td>
                        <Td>-€1.01</Td>
                    </Tr>
                    <Tr>
                        <Td>UK (England, Northern Ireland, Scotland, Wales)</Td>
                        <Td>£</Td>
                        <Td>£123,456,789.01</Td>
                        <Td>-£1.01</Td>
                    </Tr>
                </tbody>
            </Table>
            <div className="cmds-docs-stage-content-block">
                <h3>Disambiguating the dollar</h3>
                <p>
                    Multiple countries use the $ symbol to identify their currency. This creates a situation where we
                    need to give customers globally the confidence they are paying in the currency they expect.
                </p>
                <p>
                    For example, the Mexican peso uses the $ symbol. While a Mexican visiting a .com site in English
                    could make a fair guess that the $ on that site isn’t the Mexican peso, there will still be a moment
                    of uncertainty as to whether they are looking at US dollars, Canadian dollars, Australian dollars,
                    Hong Kong dollars or <a href="https://en.wikipedia.org/wiki/Dollar_sign">otherwise</a>.
                </p>
                <p>
                    While we use <a href="https://en.wikipedia.org/wiki/ISO_4217">ISO 4217</a> currency codes for
                    documentation and legal work, to keep things brief in our UI we use shortened prefixes to help
                    disambiguate the $ symbol &mdash; for example, AU$ for Australian dollars. US dollars are considered
                    the default, so have no prefix. To see the full list of currency codes for each country that uses
                    the $ symbol, see the table above.
                </p>
                <h3>Minor currencies</h3>
                <p>
                    If a currency has a minor component (for example, US cents), always express it as a portion of the
                    major currency (for example, US dollars).
                </p>
            </div>
            <div className="cmds-docs-usage-panel-wrapper">
                <UsagePanel type="correct">$0.10</UsagePanel>
                <UsagePanel type="incorrect">10¢</UsagePanel>
            </div>
            <div className="cmds-docs-stage-content-block">
                <p>Many currencies, like the Japanese yen, don’t have a minor component.</p>
                <h4>Exception: values less than one unit of minor currency</h4>
                <p>
                    Currently there is one exception that uses minor currency formatting: the promotional banner that
                    details how much each <a href="https://help.campaignmonitor.com/email-credits">email credit</a>{' '}
                    costs when credits are bought in bulk.
                </p>
                <div>
                    <img src={creditsPrice} alt="The credits pricing box in Campaign Monitor" />
                </div>
                <p>This is because:</p>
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
                <h3>Considerations</h3>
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
                <h2 className="cmds-docs-heading-size-large">Multiple currencies on one page</h2>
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

export {Currency};
