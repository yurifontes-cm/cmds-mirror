import React, {useEffect} from 'react';
import {Spacing} from '@cmds/spacing';
import './Typography.css';
import {PageHeading} from '../../../components/PageHeading';
import {TypographySection} from './TypographySection';
import {FontFamily} from './FontFamily';
import {CopyButton} from '../../../components/CopyButton';
import {HeadingWithLink} from '../../../components/HeadingLink';

const Typography = () => {
    useEffect(() => {
        document.title = 'CMDS Website | Typography';
    }, []);

    return (
        <div>
            <PageHeading
                title="Typography"
                introduction={
                    <p className="cmds-docs-styled-links">Typography consists of heading sizes, font sizes, and font weights. Where possible, an existing heading class should be used. <a href="/#/foundation/legacy-typography">View the legacy typography</a>.
                    </p>
                }
            />
            <Spacing top="medium" between="x-large">
                <div>
                    <Spacing bottom="base">
                        <HeadingWithLink component={<h2 className="cmds-docs-heading-size-large">Font weights</h2>} id="font-weights" />
                    </Spacing>

                    <div className="cmds-docs-fontfamily-section">
                        <FontFamily
                            title="Helvetica Neue Regular"
                            exampleStyle={{fontFamily: 'Helvetica Neue, Arial', fontWeight: 400}}
                        />

                        <FontFamily
                            title="Helvetica Neue Semibold"
                            exampleStyle={{fontFamily: 'Helvetica Neue, Arial', fontWeight: 500}}
                        />

                        <FontFamily
                            title={
                                <React.Fragment>
                                    Helvetica Neue <br /> Bold
                                </React.Fragment>
                            }
                            exampleStyle={{fontFamily: 'Helvetica Neue, Arial', fontWeight: 700}}
                        />
                    </div>
                </div>

                <div>
                    <Spacing bottom="medium" between="small">
                        <HeadingWithLink component={<h2 className="cmds-docs-heading-size-large">Envelope titles and copy</h2>} id="typography-envelope" />
                        <p>
                            When using titles, the elements <code>h1</code> through to <code>h6</code> should be used
                            and correctly represent hierarchy.
                        </p>
                    </Spacing>

                    <TypographySection
                        title="Title XL"
                        subTitle={
                            <div>
                                <div>42px</div>
                                <CopyButton>.cmds-typography-title-xl</CopyButton>
                            </div>
                        }
                        exampleCopy="Manage subscribers"
                        exampleClassName="cmds-typography-title-xl"
                    />

                    <TypographySection
                        title="Title 1"
                        subTitle={
                            <div>
                                <div>36px</div>
                                <CopyButton>.cmds-typography-title-1</CopyButton>
                            </div>
                        }
                        exampleCopy="Choose a template"
                        exampleClassName="cmds-typography-title-1"
                    />

                    <TypographySection
                        title="Title 2"
                        subTitle={
                            <div>
                                <div>24px</div>
                                <CopyButton>.cmds-typography-title-2</CopyButton>
                            </div>
                        }
                        exampleCopy="Subject"
                        exampleClassName="cmds-typography-title-2"
                    />

                    <TypographySection
                        title="Subtitle"
                        subTitle={
                            <div>
                                <div>18px</div>
                                <CopyButton>.cmds-typography-subtitle</CopyButton>
                            </div>
                        }
                        exampleCopy="Reuse a past email"
                        exampleClassName="cmds-typography-subtitle"
                    />

                    <TypographySection
                        title="Body"
                        subTitle={
                            <div>
                                <div>16px</div>
                                <CopyButton>.cmds-typography-body</CopyButton>
                            </div>
                        }
                        exampleCopy="What’s the subject line for this campaign?"
                        exampleClassName="cmds-typography-body"
                    />

                    <TypographySection
                        title="Small"
                        subTitle={
                            <div>
                                <div>14px</div>
                                <CopyButton>.cmds-typography-small</CopyButton>
                            </div>
                        }
                        exampleCopy="Subject line"
                        exampleClassName="cmds-typography-small"
                    />

                    <TypographySection
                        title="Mini"
                        subTitle={
                            <div>
                                <div>12px</div>
                                <CopyButton>.cmds-typography-mini</CopyButton>
                            </div>
                        }
                        exampleCopy="An effective subject line will boost your open rates."
                        exampleClassName="cmds-typography-mini"
                    />

                    <TypographySection
                        title="Code"
                        subTitle={
                            <div>
                                <div>16px</div>
                                <CopyButton>.cmds-typography-code</CopyButton>
                            </div>
                        }
                        exampleCopy="cm._domainkey.ripcurl.com.au"
                        exampleClassName="cmds-typography-code"
                    />
                </div>
            </Spacing>
        </div>
    );
};

export {Typography};
