import React from 'react';
import {ColorSwatch} from './ColorSwatch';

interface ColorItem {
    id: string;
    color: string;
    textColor?: string;
    description: string;
    title?: string;
    borderStyle?: string;
    propertyName?: string;
}

interface ColorGroupProps {
    colors: ColorItem[];
    title?: string;
}

const ColorGroup = ({colors, title}: ColorGroupProps) => {
    return (
        <div className="cmds-docs-typography cmds-docs-typography--heading-spacing-none">
            {title ? <h2 className="cmds-docs-heading-size-large">{title}</h2> : null}
            <div className="cmds-docs-color-column">
                {colors.map((colorItem) => {
                    const {
                        id,
                        color,
                        textColor = 'rgba(0, 0, 0, 0.8)',
                        description,
                        title: colorTitle,
                        borderStyle,
                        propertyName,
                    } = colorItem;

                    return (
                        <ColorSwatch
                            key={id}
                            id={id}
                            backgroundColor={color}
                            color={textColor}
                            size="normal"
                            description={description}
                            title={colorTitle}
                            style={{
                                border: borderStyle,
                            }}
                            propertyName={propertyName}
                        />
                    );
                })}
            </div>
        </div>
    );
};

export {ColorGroup};
