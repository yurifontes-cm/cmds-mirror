import React, {useEffect, useState} from 'react';

interface TypographySection {
    title?: string;
    subTitle?: React.ReactNode;
    exampleCopy?: React.ReactNode;
    exampleStyles?: any;
    exampleClassName?: string;
}

const TypographySection = ({
    title = '',
    subTitle = '',
    exampleCopy = '',
    exampleStyles = {},
    exampleClassName = '',
}: TypographySection) => {
    return (
        <div className="cmds-docs-typography-section">
            <div className="cmds-docs-typography-section__size-value">
                <h3 className="cmds-docs-typography-section__size-value-title">{title}</h3>
                <div className="cmds-docs-typography-section__size__subtitle">{subTitle}</div>
            </div>
            <div className="cmds-docs-typography-section__example">
                <h3 style={exampleStyles} className={exampleClassName}>
                    {exampleCopy}
                </h3>
            </div>
        </div>
    );
};

export {TypographySection};
