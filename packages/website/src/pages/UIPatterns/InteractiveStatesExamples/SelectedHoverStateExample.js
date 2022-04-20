import React from 'react';
import {CopyIcon, TagIcon} from '@cmds/icon';
import {Choice} from '@cmds/choice';

const SelectedHoverStateExample = () => {
    return (
        <figure id="selected-hover">
            <div style={{
                height: '300px',
                padding: '32px',
                pointerEvents: 'none',
                overflow: 'hidden',
                position: 'relative',
            }}>
                <div style={{
                    marginTop: '15px',
                    transform: 'translateX(-40%)',
                }}>
                    <div style={{
                        border: '1px solid #e9ebef',
                        borderRadius: '3px',
                        boxShadow: '0 4px 8px -4px #bebec2',
                        color: '#434d5d',
                        display: 'flex',
                        justifyContent: 'flex-end',
                    }}>
                        <div style={{display: 'flex', position: 'relative'}}>
                            <div style={{
                                backgroundColor: '#fff',
                                border: '1px solid #d2d7df',
                                borderRadius: '6px',
                                boxShadow: '0 2px 4px 0 rgba(67, 77, 93, 0.2)',
                                padding: '24px',
                                position: 'absolute',
                                right: '0',
                                top: '65px',
                                width: '255px'
                            }}>
                                <div style={{paddingBottom: '8px'}}>
                                    <Choice
                                        id="2022"
                                        name="filter-tags-options"
                                        onChange={() => {}}
                                        type="checkbox"
                                        label="2022"
                                        checked={true}
                                    />
                                </div>
                                <div style={{paddingBottom: '8px'}}>
                                    <Choice
                                        id="bread-talks"
                                        name="filter-tags-options"
                                        onChange={() => {}}
                                        type="checkbox"
                                        label="Bread Talks"
                                    />
                                </div>
                                <Choice
                                    id="devcamp"
                                    name="filter-tags-options"
                                    onChange={() => {}}
                                    type="checkbox"
                                    label="Devcamp"
                                />
                            </div>
                            <div style={{
                                alignItems: 'center',
                                backgroundColor: '#f5f6f8',
                                display: 'flex',
                                padding: '1rem 1.5rem'
                            }}>
                                <CopyIcon size="base" />
                                <span style={{marginLeft: '8px'}}>Copy</span>
                            </div>
                            <div style={{
                                alignItems: 'center',
                                backgroundColor: '#e9ebef',
                                display: 'flex',
                                padding: '1rem 1.5rem'
                            }}>
                                <TagIcon size="base" />
                                <span style={{marginLeft: '8px'}}>Tag</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <figcaption>The Copy button is hovered with a mouse while the Tag button is in an active state</figcaption>
        </figure>
    );
};

export {SelectedHoverStateExample};