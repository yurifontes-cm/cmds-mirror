import React from 'react';
import {CopyIcon, TagIcon} from '@cmds/icon';
import {Checkbox} from '@cmds/checkbox';



const SelectedHoverStateExample = () => {
    return (
        <figure id="selected-hover">
            <div
                style={{
                height: '300px',
                padding: '32px',
                pointerEvents: 'none',
                overflow: 'hidden',
                position: 'relative',
            }}>
                <div
                    style={{
                    marginTop: '15px',
                    transform: 'translateX(-40%)',
                }}>
                    <div
                        style={{
                        border: '1px solid var(--cmds-g-color-border-secondary)',
                        borderRadius: '3px',
                        boxShadow: 'var(--cmds-g-shadow-level-popup)',
                        color: 'var(--cmds-g-color-text-primary)',
                        display: 'flex',
                        justifyContent: 'flex-end',
                    }}>
                        <div style={{display: 'flex', position: 'relative'}}>
                            <div
                                style={{
                                backgroundColor: 'var(--cmds-g-color-background-popup)',
                                border: '1px solid var(--cmds-g-color-border-primary)',
                                borderRadius: '6px',
                                boxShadow: 'var(--cmds-g-shadow-level-popup)',
                                padding: '24px',
                                position: 'absolute',
                                right: '0',
                                top: '65px',
                                width: '255px',
                            }}>
                                <div style={{paddingBottom: '8px'}}>
                                    <Checkbox
                                        id="2022"
                                        name="filter-tags-options"
                                        onChange={() => {}}
                                        label="2022"
                                        checked={true}
                                    />
                                </div>
                                <div style={{paddingBottom: '8px'}}>
                                    <Checkbox
                                        id="bread-talks"
                                        name="filter-tags-options"
                                        onChange={() => {}}
                                        label="Bread Talks"
                                    />
                                </div>
                                <Checkbox
                                    id="devcamp"
                                    name="filter-tags-options"
                                    onChange={() => {}}
                                    label="Devcamp"
                                />
                            </div>
                            <div
                                style={{
                                alignItems: 'center',
                                backgroundColor: 'var(--cmds-g-color-hover)',
                                display: 'flex',
                                padding: '1rem 1.5rem',
                            }}>
                                <CopyIcon size="base" />
                                <span style={{marginLeft: '8px'}}>Copy</span>
                            </div>
                            <div
                                style={{
                                alignItems: 'center',
                                backgroundColor: 'var(--cmds-g-color-hover)',
                                display: 'flex',
                                padding: '1rem 1.5rem',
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