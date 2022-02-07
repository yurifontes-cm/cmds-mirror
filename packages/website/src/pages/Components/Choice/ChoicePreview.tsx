import React, {Component, useState} from 'react';
import {Choice} from '@cmds/choice';
import {Spacing} from '../../../components/Spacing';

const ChoicePreview = () => {

    const [selectedChoicePanel, setSelectedChoicePanel] = useState('bowie')
    return (
    <Spacing between="32">
        <div>
            <Spacing below="16">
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
            <Spacing below="16">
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
            <Spacing below="16">
                <h4 className="doc-h4">Panel appearance</h4>
            </Spacing>
                        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gridGap: '0.5rem'}}>
                                <Choice
                                    appearance="panel"
                                    checked={selectedChoicePanel === 'bowie'}
                                    label="Musician, deceased"
                                    name="radio-panel"
                                    heading="David Bowie"
                                    id="preview-panel-1"
                                    onChange={() => {
                                        setSelectedChoicePanel('bowie');
                                    }}
                                />

                                <Choice
                                    appearance="panel"
                                    checked={selectedChoicePanel ==='kobain'}
                                    label="Musician, deceased"
                                    defaultChecked={true}
                                    name="radio-panel"
                                    heading="Kurt Cobain"
                                    id="preview-panel-2"
                                    onChange={() => {
                                        setSelectedChoicePanel('kobain');
                                    }}
                                />

                                <Choice
                                    appearance="panel"
                                    checked={selectedChoicePanel === 'grohl'}
                                    label="Foo Fighters"
                                    name="radio-panel"
                                    heading="Dave Grohl"
                                    id="preview-panel-3"
                                    onChange={() => {
                                        setSelectedChoicePanel('grohl');
                                    }}
                                />

                                <Choice
                                    appearance="panel"
                                    checked={selectedChoicePanel === 'ramsay'}
                                    label="Marianas Trench"
                                    name="radio-panel"
                                    heading="Josh Ramsay"
                                    id="preview-panel-4"
                                    onChange={() => {
                                        setSelectedChoicePanel('ramsay');
                                    }}
                                />
                        </div>

        </div>
    </Spacing>
)
            };

export {ChoicePreview};
