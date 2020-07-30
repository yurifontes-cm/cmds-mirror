import React, {Component} from 'react';
import {Choice} from '@cmds/choice';
import {Spacing} from '@cmds/spacing';

const ChoicePreview = () => { 
    return (
    <Spacing between="medium">
        <div>
            <Spacing below="small">
                <h4 className="doc-h4">Radio type</h4>
            </Spacing>
            <Choice
                defaultChecked={true}
                onChange={() => {}}
                id="preview-apple"
                label="Apples"
                name="fruit"
            />
            <Choice
                onChange={() => {}}
                id="preview-pear"
                label="Pears"
                name="fruit"
            />
        </div>
        <div>
            <Spacing below="small">
                <h4 className="doc-h4">Checkbox type</h4>
            </Spacing>
                        <div>
                            <Choice
                                type="checkbox"
                                name="checkboxes"
                                label="Ur Life One Night"
                                id="preview-checkbox-1"
                                onChange={() => {}}
                            />
                            <Choice
                                type="checkbox"
                                name="checkboxes"
                                label="Can’t Keep Checking My Phone"
                                id="preview-checkbox-2"
                                onChange={() => {}}
                            />
                            <Choice
                                type="checkbox"
                                name="checkboxes"
                                label="Extreme Wealth and Casual Cruelty"
                                id="preview-checkbox-3"
                                onChange={() => {}}
                            />
                            <Choice
                                type="checkbox"
                                name="checkboxes"
                                label="The World Is Crowded"
                                id="preview-checkbox-4"
                                onChange={() => {}}
                            />
                        </div>
        </div>
        <div>
            <Spacing below="small">
                <h4 className="doc-h4">Panel appearance</h4>
            </Spacing>
                        <div className="cmds-grid cmds-grid--wrap cmds-grid--fluid cmds-grid--gutter-h-x-small cmds-grid--gutter-v">
                            <div className="cmds-grid-6 cmds-grid__item cmds-grid cmds-grid--fluid">
                                <Choice
                                    appearance="panel"
                                    checked={true}
                                    label="Musician, deceased"
                                    name="radio-panel"
                                    heading="David Bowie"
                                    id="preview-panel-1"
                                    onChange={() => {}}
                                />
                            </div>
                            <div className="cmds-grid-6 cmds-grid__item cmds-grid cmds-grid--fluid">
                                <Choice
                                    appearance="panel"
                                    checked={false}
                                    label="Musician, deceased"
                                    defaultChecked={true}
                                    name="radio-panel"
                                    heading="Kurt Cobain"
                                    id="preview-panel-2"
                                    onChange={() => {}}
                                />
                            </div>
                            <div className="cmds-grid-6 cmds-grid__item cmds-grid cmds-grid--fluid">
                                <Choice
                                    appearance="panel"
                                    checked={false}
                                    label="Foo Fighters"
                                    name="radio-panel"
                                    heading="Dave Grohl"
                                    id="preview-panel-3"
                                    onChange={() => {}}
                                />
                            </div>
                            <div className="cmds-grid-6 cmds-grid__item cmds-grid cmds-grid--fluid">
                                <Choice
                                    appearance="panel"
                                    checked={false}
                                    label="Marianas Trench"
                                    name="radio-panel"
                                    heading="Josh Ramsay"
                                    id="preview-panel-4"
                                    onChange={() => {}}
                                />
                            </div>
                        </div>
                    
        </div>
    </Spacing>
)
            };

export {ChoicePreview};
