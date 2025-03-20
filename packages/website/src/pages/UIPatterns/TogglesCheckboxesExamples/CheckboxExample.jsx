import React from 'react';
import {Checkbox} from '@cmds/checkbox';

const CheckboxExample = () => {
    return (
        <figure id="checkbox">
            <div style={{
                padding: '48px',
                pointerEvents: 'none',
                overflow: 'hidden',
                position: 'relative',
            }}>
                <div style={{
                    color: 'var(--cmds-docs-color-text)',
                    fontSize: '14px',
                    marginBottom: '8px',
                }}>HTML page</div>
                <div style={{
                    alignItems: 'center',
                    boxShadow: 'inset 0 0 0 1px #d2d7df',
                    borderRadius: '3px',
                    display: 'flex',
                    fontSize: '14px',
                    justifyContent: 'space-between',
                    lineHeight: '1.5',
                    height: '50px',
                    padding: '0 6px 0 16px',
                }}>
                    <div>good-news-everyone.html</div>
                    <div style={{
                        display: 'flex',
                        justifyContent: 'center',
                    }}>
                        <div style={{
                            border: '1px solid #d2d7df',
                            borderRadius: '3px',
                            color: 'var(--cmds-docs-color-text)',
                            fontWeight: '600',
                            display: 'inline-block',
                            lineHeight: '1',
                            padding: '0.75rem 1.5rem',
                        }}>
                            Select file
                        </div>
                    </div>
                </div>
                <div style={{
                    color: 'var(--cmds-docs-color-text)',
                    fontSize: '14px',
                    marginBottom: '8px',
                    marginTop: '32px',
                }}>Zip file with images and/or CSS files (optional)</div>
                <div style={{
                    alignItems: 'center',
                    boxShadow: 'inset 0 0 0 1px #d2d7df',
                    borderRadius: '3px',
                    display: 'flex',
                    fontSize: '14px',
                    justifyContent: 'space-between',
                    lineHeight: '1.5',
                    height: '50px',
                    padding: '0 6px 0 16px',
                }}>
                    <div>good-news-everyone__19Oct_assets.zip</div>
                    <div style={{
                        display: 'flex',
                        justifyContent: 'center',
                    }}>
                        <div style={{
                            border: '1px solid #d2d7df',
                            borderRadius: '3px',
                            color: 'var(--cmds-docs-color-text)',
                            fontWeight: '600',
                            display: 'inline-block',
                            lineHeight: '1',
                            padding: '0.75rem 1.5rem',
                        }}>
                            Select file
                        </div>
                    </div>
                </div>
                <div style={{
                    color: 'var(--cmds-docs-color-text-light)',
                    fontSize: '12px',
                    marginTop: '8px',
                }}>
                    The maximum file size is 20MB.
                </div>
                <div style={{marginTop: '32px'}}>
                    <Checkbox
                        checked={true}
                        name="checkbox-example"
                        id="example"
                        onChange={() => {}}
                        label="Move CSS inline (for best results in Gmail and Outlook)"
                    />
                </div>
            </div>
            <figcaption>An example of a checkbox in the context of importing HTML</figcaption>
        </figure>
    );
};

export {CheckboxExample};