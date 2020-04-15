import React, {PureComponent} from 'react';
import changelog from './changelog.md';
import ReactMarkdown from 'react-markdown';
import {Button} from '@cmds/button';
import {Table, Th, Td} from '@cmds/table';
import {Feedback} from '~components/Feedback';

class Currency extends PureComponent {
    constructor(props) {
        super(props);
    }

    componentDidMount() {
        document.title = 'Currency | CMDS Website';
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
            <div className="c-content">
                <div className="doc-description">
                    <div className="cmds-grid cmds-grid--fluid cmds-grid--v-center cmds-grid--gutter-h">
                        <div className="cmds-grid__item">
                            <h1 className="doc-h1">Currency</h1>
                        </div>
                        <div className="cmds-grid__item cmds-grid--split">
                            <Feedback componentName="Currency" />
                        </div>
                    </div>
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
                        within a country. It can also change depending on              <em>where</em> you are referring to the currency.</p>

                    <ul>
                        <li><Button appearance="link"
                            onClick={this.handleClick('#formatting')}>Currency formatting</Button>
                            <ul>
                                <li><Button appearance="link"
                            onClick={this.handleClick('#minor')}>Minor currencies</Button></li>
                            <li><Button appearance="link"
                            onClick={this.handleClick('#disambiguate-dollar')}>Disambiguating the dollar</Button></li>
                            </ul>
                        </li>
                        <li><Button appearance="link"
                            onClick={this.handleClick('#multiple')}>Multiple currencies on one page</Button></li>
                    </ul>

                    <hr />

                    <h2 className="doc-h2" id="formatting">Currency formatting</h2>

                    <p>We reference the work Microsoft has done in Windows for formatting currencies.</p>

                    <p>Below is a table of the countries that use the currencies we currently support, and how to format the numbers, currency symbols, and <Button appearance="link"
                            onClick={this.handleClick('#disambiguate-dollar')}>currency codes</Button> for each.</p>

                    <p>Spacing between currency symbol and number is important, and where it exists should be non-breaking. Negative numbers can also be represented differently depending on country and language.</p>

                    <p className="cmds-spacing--auto-large cmds-spacing--outer-3x-large">Countries that have multiple
                    formats depending on language include Canada, Cyprus, and Luxembourg.</p>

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
                                <Td>
                                    Australia
                                </Td>
                                <Td>
                                    $
                                </Td>
                                <Td>
                                    AU$123,456,789.01
                                </Td>
                                <Td>
                                    -AU$1.01
                                </Td>
                            </tr>
                            <tr>
                                <Td>
                                    Canada
                                </Td>
                                <Td>
                                    $
                                </Td>
                                <Td>
                                    CA$123,456,789.01
                                </Td>
                                <Td>
                                    -CA$1.01
                                </Td>
                            </tr>
                            <tr>
                                <Td>Canada (French)</Td>
                                <Td>$</Td>
                                <Td>123&nbsp;456&nbsp;789,01&nbsp;$&nbsp;CA</Td>
                                <Td>(1,01&nbsp;$&nbsp;CA)</Td>
                            </tr>
                            <tr>
                                <Td>
                                    New Zealand
                                </Td>
                                <Td>
                                    $
                                </Td>
                                <Td>
                                    NZ$123,456,789.01
                                </Td>
                                <Td>
                                    -NZ$1.01
                                </Td>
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

                    <h3 id="disambiguate-dollar">Disambiguating the dollar</h3>
                    <p>Multiple countries use the $ symbol to identify their currency. This creates a situation where we need to give customers globally the confidence they are paying in the currency they expect.</p>

                    <p>For example, the Mexican peso uses the $ symbol. While a Mexican visiting a .com site in English could make a fair guess that the $ on that site isn’t the Mexican peso, there will still be a moment of uncertainty as to whether they are looking at US dollars, Canadian dollars, Australian dollars, Hong Kong dollars or <a
                        href="https://en.wikipedia.org/wiki/Dollar_sign">otherwise</a>.</p>

                    <p>While we use <a href="https://en.wikipedia.org/wiki/ISO_4217">ISO 4217</a> currency codes for documentation and legal work, to keep things brief in our UI we use shortened prefixes to help disambiguate the $ symbol &mdash; for example, AU$ for Australian dollars. US dollars are considered the default, so have no prefix. To see the full list of currency codes for each country that uses the $ symbol, see the table above.</p>

                    <h3 id="minor">Minor currencies</h3>
                    <p>If a currency has a minor component (for example, US cents), always express it as a portion of the major currency (for example, US dollars).</p>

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

                    <h4><strong>Exception: values less than one unit of minor currency</strong></h4>
                    <p>Currently there is one exception that uses minor currency formatting: the promotional banner that details how much each <a href="https://help.campaignmonitor.com/email-credits">email credit</a> costs when credits are bought in bulk.</p>

                    <img
                        alt="The credits pricing box in Campaign Monitor"
                        src={require('./credits-price.png')}
                    />

                    <p>This is because:</p>

                    <ul>
                        <li>Email credit costs can include values that are less than one unit of minor currency. For example, values of less than 1 US cent.</li>
                        <li>The width of the container is very small, and to represent the currency using its major component would take up too much space.</li>
                        <li>The individual credits cost so little, that using the minor currency increases readability due to there being less numbers.</li>
                    </ul>

                    <h4 className="cmds-spacing--outer cmds-heading-sub-title">Considerations</h4>

                    <ul>
                        <li>Don't mix minor currency formatting with major.</li>
                        <li>In a list of prices, make sure to use the same number of significant figures.</li>
                    </ul>

                    <div className="cmds-grid cmds-grid--gutter-h cmds-spacing--outer-large">
                        <span className="cmds-g-visuallyhidden">Examples of correct (“do”) and incorrect (“don’t”) usage.</span>
                        <div className="cmds-grid-6 cmds-grid__item u-flex-column">
                            <span className="cmds-g-visuallyhidden">Do:</span>
                            <div className="c-usage-guide cmds-spacing--inner-x-large">
                                <div className="u-flex-grow">
                                    <p className="margin-padding-reset">1.10¢<br />
                                    0.88¢<br />
                                    0.77¢</p>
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
                                    <p className="margin-padding-reset">$0.011<br />
                                    $0.0088<br />
                                    0.77¢</p>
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

                    <hr />

                    <h2 className="doc-h2" id="multiple">Multiple currencies on one page</h2>
                    <p>When including multiple currencies on the one page, start with the currency code, followed by a non-breaking space, then the numerical amount with no currency symbol.</p>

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
                </div>

                <div className="doc-changelog cmds-spacing--auto-large cmds-spacing--inside-vertical-base">
                    <h2 className="cmds-heading-headline--large"
                        id="changelog">Changelog</h2>
                    <div className="c-changelog">
                        <ReactMarkdown className="c-changelog__content"
                            source={changelog} />
                    </div>
                </div>
            </div>
        );
    }
}

export {Currency};
