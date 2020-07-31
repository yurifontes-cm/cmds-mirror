import React, {useEffect} from 'react';
import {Spacing} from '@cmds/spacing';
import './Typography.css';
import {PageHeading} from '../../../components/PageHeading';
import {TypographySection} from './TypographySection';
import {FontFamily} from './FontFamily';
import {CopyButton} from '../../../components/CopyButton';

const Typography = () => {
    useEffect(() => {
        document.title = 'CMDS Website | Typography';
    }, []);

    return (
        <div>
            <PageHeading
                title="Typography"
                introduction="Typography consists of heading sizes, font sizes, and font weights. Where possible, an existing heading class should be used."
            />
            <Spacing top="medium" between="x-large">
                <div>
                    <Spacing bottom="base">
                        <h2 className="cmds-docs-heading-size-large">Font weights</h2>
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
                        <h2 className="cmds-docs-heading-size-large">Heading sizes</h2>
                        <p>
                            When using headings, the elements <code>h1</code> through to <code>h6</code> should be used
                            and correctly represent hierarchy.
                        </p>
                    </Spacing>

                    <TypographySection
                        title="Size 42"
                        subTitle={<CopyButton>.cmds-title--x-large</CopyButton>}
                        exampleCopy="Manage subscribers"
                        exampleClassName="cmds-title--x-large"
                        exampleStyles={{fontFamily: 'Helvetica Neue, Arial'}}
                    />

                    <TypographySection
                        title="Size 36"
                        subTitle={<CopyButton>.cmds-title--large</CopyButton>}
                        exampleCopy="Manage subscribers"
                        exampleClassName="cmds-title--large"
                        exampleStyles={{fontFamily: 'Helvetica Neue, Arial'}}
                    />

                    <TypographySection
                        title="Size 24"
                        subTitle={<CopyButton>.cmds-title</CopyButton>}
                        exampleCopy="Manage subscribers"
                        exampleClassName="cmds-title"
                        exampleStyles={{fontFamily: 'Helvetica Neue, Arial'}}
                    />
                </div>

                <div>
                    <Spacing bottom="large" between="small">
                        <h2 className="cmds-docs-heading-size-large">UI Copy font sizes</h2>
                        <p>General font sizes applied to various UI elements.</p>
                    </Spacing>

                    <TypographySection
                        title="Size 16"
                        subTitle="General body copy, Tabs, Toast, Codeblock, Choice heading, Overflow menu"
                        exampleCopy="Create a new campaign"
                        exampleStyles={{fontSize: '16px', fontFamily: 'Helvetica Neue, Arial'}}
                    />

                    <TypographySection
                        title="Size 14"
                        subTitle="Table, Tooltip, form controls &amp; labels, Card content, Statistic headings"
                        exampleCopy="Create a new campaign"
                        exampleStyles={{fontSize: '14px', fontFamily: 'Helvetica Neue, Arial'}}
                    />

                    <TypographySection
                        title="Size 13"
                        subTitle="Toggle label, Activity gauge, smaller size buttons"
                        exampleCopy="Create a new campaign"
                        exampleStyles={{fontSize: '13px', fontFamily: 'Helvetica Neue, Arial'}}
                    />

                    <TypographySection
                        title="Size 12"
                        subTitle="Lozenge, Status badge, tags"
                        exampleCopy="Create a new campaign"
                        exampleStyles={{fontSize: '13px', fontFamily: 'Helvetica Neue, Arial'}}
                    />
                </div>
            </Spacing>
        </div>
    );
};

export {Typography};
