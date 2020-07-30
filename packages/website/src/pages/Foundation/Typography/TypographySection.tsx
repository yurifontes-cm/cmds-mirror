import React, {useEffect, useState} from 'react';
const TypographySection = ({
    title = '',
    subTitle = '',
    exampleCopy = '',
    exampleStyles = {},
    exampleClassName = '',
}) => {
    return (
        <div className="cmds-docs-typography-section">
            <div className="cmds-docs-typography-section__size-value">
                <h3 className="cmds-docs-typography-section__size-value-title">{title}</h3>
                <p className="cmds-docs-typography-section__size__subtitle">{subTitle}</p>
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
