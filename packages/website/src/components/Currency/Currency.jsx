import React, {PureComponent} from 'react';
import changelog from './changelog.md';
import ReactMarkdown from 'react-markdown';
import {Table, Th, Td} from '@cmds/table';
import {Feedback} from '~components/Feedback';

class Currency extends PureComponent {
    constructor(props) {
        super(props);
    }

    handleClick = targetId => () => {
        const scrollPos = document.querySelector(targetId).offsetTop;
        const scrollPad = 50;

        window.scrollTo({
            top: scrollPos - scrollPad,
            behavior: 'smooth',
        });
    }

    render() {
        return (
            <div className="doc-o-content">
                <div className="doc-o-container c-section--description">
                    <h1 className="doc-h1">Currency</h1>
                    <p>Campaign Monitor supports six currencies:</p>

                    <ul>
                        <li>Australian dollars (AUD)</li>
                        <li>Canadian dollars (CAD)</li>
                        <li>Euros (EUR)</li>
                        <li>New Zealand dollars (NZD)</li>
                        <li>Pound sterling (GBP)</li>
                        <li>US dollars (USD)</li>
                    </ul>

                    <p>How you format these currencies, including spacing, digit grouping,
                        and how negative numbers are represented, can change depending on
                        region, country, and whether or not multiple languages are spoken
                        within a country.</p>

                    <h2>Minor currencies</h2>
                    <p>If a currency has a minor component, for example, US cents, always express
                     it as a portion of the major currency, for example, dollars.</p>

                    <div className="cmds-grid cmds-grid--gutter-h cmds-spacing--outer-large">
                        <span className="cmds-g-visuallyhidden">Examples of correct (“do”) and incorrect (“don’t”) usage.</span>
                        <div className="cmds-grid-6 cmds-grid__item u-flex-column">
                            <span className="cmds-g-visuallyhidden">Do:</span>
                            <div className="c-usage-guide cmds-spacing--inner-x-large">
                                <div className="u-flex-grow">
                                    <p className="margin-padding-reset">$0.10</p>
                                </div>
                            </div>
                            <div className="cmds-spacing--inner c-usage-guide-correct">
                                <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h"
                                    role="presentation">
                                    <div className="cmds-grid__item">✔</div>
                                    <div className="cmds-grid__item">Do</div>
                                </div>
                            </div>
                        </div>
                        <div className="cmds-grid-6 cmds-grid__item u-flex-column">
                            <span className="cmds-g-visuallyhidden">Don’t:</span>
                            <div className="c-usage-guide cmds-spacing--inner-x-large">
                                <div className="u-flex-grow">
                                    <p className="margin-padding-reset">10¢</p>
                                </div>
                            </div>
                            <div className="cmds-spacing--inner c-usage-guide-incorrect">
                                <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h"
                                    role="presentation">
                                    <div className="cmds-grid__item">✘</div>
                                    <div className="cmds-grid__item">Don’t</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <p>Many currencies, like the Japanese yen, don’t have a minor component.</p>

                    <h2>Currency codes and disambiguating the dollar</h2>
                    <p>Multiple countries use the $ symbol to indicate currency. While it’s
                        preferable to localize a site and avoid using <a href="https://en.wikipedia.org/wiki/ISO_4217">
                        ISO 4217</a> currency codes, there are situations where they’re needed.</p>

                    <p>For example, the Mexican peso uses the $ symbol. While a Mexican visiting a
                        .com site in English could make a fair guess that the $ on that site isn’t
                        the Mexican peso, there will still be a moment of uncertainty as to whether
                        they are looking at US dollars (USD), Canadian dollars (CAD), Australian
                        dollars (AUD), Hong Kong dollars (HKD) or <a
                        href="https://en.wikipedia.org/wiki/Dollar_sign">otherwise</a>.</p>

                    <p>As such, if you’ve got geo-location in place, feel free to strip the
                        currency code when your visitor location and currency align. When they
                        don’t, or if you don’t have geo-location in place, make
                        sure to ammend all values with the relevant currency code. Where you
                        place the currency code depends on where it is displayed.</p>

                    <h3>Product pricing</h3>
                    <p>Because consumers are generally price sensitive, when you’re displaying a
                        single currency that uses the $ symbol and you’re advertising a product
                        price, start with the $ symbol, followed by the amount, then a non-breaking
                        space, then the currency code. You may even consider displaying the
                        currency code as a smaller or differently styled font. This makes it easier
                        for the customer to compare prices.
                    </p>

                    <div className="cmds-grid cmds-grid--gutter-h cmds-spacing--outer-large">
                        <span className="cmds-g-visuallyhidden">Examples of correct (“do”) and incorrect (“don’t”) usage.</span>
                        <div className="cmds-grid-6 cmds-grid__item u-flex-column">
                            <span className="cmds-g-visuallyhidden">Do:</span>
                            <div className="c-usage-guide cmds-spacing--inner-x-large">
                                <div className="u-flex-grow">
                                    <p className="margin-padding-reset">$9&nbsp;USD</p>
                                </div>
                            </div>
                            <div className="cmds-spacing--inner c-usage-guide-correct">
                                <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h"
                                    role="presentation">
                                    <div className="cmds-grid__item">✔</div>
                                    <div className="cmds-grid__item">Do</div>
                                </div>
                            </div>
                        </div>
                        <div className="cmds-grid-6 cmds-grid__item u-flex-column">
                            <span className="cmds-g-visuallyhidden">Don’t:</span>
                            <div className="c-usage-guide cmds-spacing--inner-x-large">
                                <div className="u-flex-grow">
                                    <p className="margin-padding-reset">USD$9</p>
                                </div>
                            </div>
                            <div className="cmds-spacing--inner c-usage-guide-incorrect">
                                <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h"
                                    role="presentation">
                                    <div className="cmds-grid__item">✘</div>
                                    <div className="cmds-grid__item">Don’t</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <h3>Multiple currencies</h3>
                    <p>When including multiple currencies on the one page, start with the currency
                        code, followed by a non-breaking space, then the numerical amount with no
                        currency symbol.</p>

                    <div className="cmds-grid cmds-grid--gutter-h cmds-spacing--outer-large">
                        <span className="cmds-g-visuallyhidden">Examples of correct (“do”) and incorrect (“don’t”) usage.</span>
                        <div className="cmds-grid-6 cmds-grid__item u-flex-column">
                            <span className="cmds-g-visuallyhidden">Do:</span>
                            <div className="c-usage-guide cmds-spacing--inner-x-large">
                                <div className="u-flex-grow">
                                    <p className="margin-padding-reset">USD&nbsp;9<br />
                                    EUR&nbsp;9<br />
                                    AUD&nbsp;11</p>
                                </div>
                            </div>
                            <div className="cmds-spacing--inner c-usage-guide-correct">
                                <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h"
                                    role="presentation">
                                    <div className="cmds-grid__item">✔</div>
                                    <div className="cmds-grid__item">Do</div>
                                </div>
                            </div>
                        </div>
                        <div className="cmds-grid-6 cmds-grid__item u-flex-column">
                            <span className="cmds-g-visuallyhidden">Don’t:</span>
                            <div className="c-usage-guide cmds-spacing--inner-x-large">
                                <div className="u-flex-grow">
                                    <p className="margin-padding-reset">$9&nbsp;USD<br />
                                    €9&nbsp;EUR<br />
                                    $11&nbsp;AUD</p>
                                </div>
                            </div>
                            <div className="cmds-spacing--inner c-usage-guide-incorrect">
                                <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h"
                                    role="presentation">
                                    <div className="cmds-grid__item">✘</div>
                                    <div className="cmds-grid__item">Don’t</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <h2>Currency formatting</h2>

                    <p>We reference the work Microsoft has done in Windows for formatting currencies.</p>

                    <p>Below is a table of countries that use the currencies we currently support,
                        and how to format the numbers and currency symbols depending on country and
                        language. Note that while the Australian, Canadian (English), New Zealand
                        and US currencies are all represented by the dollar symbol ($) and use the
                        same formatting, they are different currencies.</p>

                    <p>Spacing between currency symbol and number is important, and where it exists
                        should be non-breaking. Negative numbers can also be represented
                        differently depending on country and language.</p>

                    <p className="cmds-spacing--auto-large cmds-spacing--outer-3x-large">Countries that have multiple
                    formats depending on language: Canada, Cyprus, Luxembourg.</p>

                    <Table>
                        <thead>
                            <tr>
                                <Th textAlign="left">Country</Th>
                                <Th textAlign="left">Major currency symbol</Th>
                                <Th textAlign="left">Digit grouping and currency symbol placement</Th>
                                <Th textAlign="left">Negative currency format</Th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <Td>
                                    Australia<br />
                                    Canada<br />
                                    New Zealand<br />
                                    United States of America
                                </Td>
                                <Td>
                                    $
                                </Td>
                                <Td>
                                    $123,456,789.01
                                </Td>
                                <Td>
                                    -$1.01
                                </Td>
                            </tr>
                            <tr>
                                <Td>Canada (French)</Td>
                                <Td>$</Td>
                                <Td>123&nbsp;456&nbsp;789,01&nbsp;$</Td>
                                <Td>(1,01&nbsp;$)</Td>
                            </tr>
                            <tr>
                                <Td>Andorra<br />
                                    Cyprus (Greek)<br />
                                    Germany<br />
                                    Greece<br />
                                    Italy<br />
                                    Belgium<br />
                                    Luxembourg (French, German)<br />
                                    Montenegro<br />
                                    Netherlands<br />
                                    San Marino<br />
                                    Slovakia<br />
                                    Slovenia<br />
                                    Spain<br />
                                    Vatican City
                                </Td>
                                <Td>€</Td>
                                <Td>123.456.789,01&nbsp;€</Td>
                                <Td>-1,01&nbsp;€</Td>
                            </tr>
                            <tr>
                                <Td>Austria</Td>
                                <Td>€</Td>
                                <Td>€&nbsp;123.456.789,01</Td>
                                <Td>-€&nbsp;1,01</Td>
                            </tr>
                            <tr>
                                <Td>Cyprus (Turkish)</Td>
                                <Td>€</Td>
                                <Td>€123.456.789,01</Td>
                                <Td>-€1,01</Td>
                            </tr>
                            <tr>
                                <Td>Estonia<br />
                                Finland<br />
                                France<br />
                                Kosovo<br />
                                Latvia<br />
                                Lithuania<br />
                                Luxembourg (Luxembourgish)<br />
                                Monaco<br />
                                Portugal
                                </Td>
                                <Td>€</Td>
                                <Td>123&nbsp;456&nbsp;789,01&nbsp;€</Td>
                                <Td>-1,01&nbsp;€</Td>
                            </tr>
                            <tr>
                                <Td>Ireland<br />
                                Malta</Td>
                                <Td>€</Td>
                                <Td>€123,456,789.01</Td>
                                <Td>-€1.01</Td>
                            </tr>
                            <tr>
                                <Td>UK (England, Northern Ireland, Scotland, Wales)</Td>
                                <Td>£</Td>
                                <Td>£123,456,789.01</Td>
                                <Td>-£1.01</Td>
                            </tr>
                        </tbody>
                    </Table>
                </div>

                <div className="c-section c-section--changelog cmds-spacing--auto-large">
                    <h2 className="cmds-heading-headline--large"
                        id="changelog">Changelog</h2>
                    <div className="c-changelog">
                        <ReactMarkdown className="c-changelog__content"
                            source={changelog} />
                    </div>
                </div>

                <div className="c-section c-section--changelog cmds-spacing--outer-4x-large">
                    <Feedback componentName="Currency" />
                </div>

            </div>
        );
    }
}

export {Currency};
