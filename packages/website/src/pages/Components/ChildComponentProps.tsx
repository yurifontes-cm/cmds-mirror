import React from 'react';
import {Spacing} from '../../components/Spacing';
import {PropTable} from './PropTable';
import {TableRowDisplay} from './TableRowDisplay';

const ChildComponentProps = ({childComponents, techSpecDescription, typeDefinitions}) => {
        return (
            <React.Fragment>
                <Spacing top="48">
                    <h2 className="cmds-docs-heading-size-large">Child component properties</h2>
                </Spacing>
                {childComponents.map((component: {[key: string]: any}, index) => {

                    const {name} = component;

                    const hasMatchedTechnicalDescription = Boolean(techSpecDescription[name]);

                    return (
                        <React.Fragment key={`child-${index}`}>
                            <h3 className="cmds-docs-properties-heading-size-base">{component.displayName}</h3>
                            {hasMatchedTechnicalDescription ? <div className="cmds-docs-component-description cmds-docs-styled-links">
                                {techSpecDescription[name]}
                            </div> : null}
                            <PropTable rows={<TableRowDisplay componentData={component.props} componentTypeDefinitions={typeDefinitions} />} />
                        </React.Fragment>
                    );
                })}
            </React.Fragment>
        );
    };

export {ChildComponentProps};