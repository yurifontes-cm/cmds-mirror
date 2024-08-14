import React, {useEffect, useState} from 'react';
import {PageHeading} from '../../../components/PageHeading';
import {ElevationItem} from './ElevationItem';
import {HeadingWithLink} from '../../../components/HeadingLink';
import {ElevationCategory} from './ElevationCategory';
import {Box} from '@cmds/box';
import './Elevation.css';

const Elevation = () => {
    useEffect(() => {
        document.title = 'CMDS Website | Elevation';
    }, []);

    return (
        <div>
            <PageHeading
                title="Elevation"
                introduction="Elevation uses shadows to give users a visual clue that an object or experience is elevated in priority or hierarchy."
            />
            <div style={{marginTop: '48px'}}>
                <div className="cmds-docs-elevation-group cmds-docs-elevation-group--four-column">
                    <ElevationItem level={1} />
                    <ElevationItem level={2} />
                    <ElevationItem level={3} />
                    <ElevationItem level={4} />
                </div>

                <div className="cmds-docs-typography">
                    <HeadingWithLink component={<h2>Usage</h2>} id="elevation-usage" />

                    <p>
                        To dinstinguish between different levels of elevation, elevations have been categorised based on their application.
                    </p>
                </div>

                <div className="cmds-docs-elevation-group" style={{gap: '24px'}}>
                    <ElevationCategory categoryName="Panel">
                        <div style={{background: '#fff', padding: '1.5rem', boxShadow: 'var(--cmds-g-shadow-level-panel', width: '100%', height: '150px'}}>
                            <p>The first layer of elevation grouping things on a page.</p>
                        </div>
                    </ElevationCategory>

                    <div style={{display: 'flex', gap: '16px'}}>
                        <ElevationCategory categoryName="Popup">
                            <div style={{background: '#fff', borderRadius: '6px', padding: '1.5rem', boxShadow: 'var(--cmds-g-shadow-level-popup)', width: '255px', height: '150px'}}>
                                Pickers, and popups.
                            </div>
                        </ElevationCategory>

                        <ElevationCategory categoryName="Menu">
                        <div style={{background: '#fff', borderRadius: '6px', padding: '1.5rem', boxShadow: 'var(--cmds-g-shadow-level-popup)', width: '255px', height: '150px'}}>
                            OverflowMenu and other navigation related items.
                        </div>
                        </ElevationCategory>
                    </div>

                    <ElevationCategory categoryName="Notification">
                        <div style={{background: '#fff', borderRadius: '6px', padding: '1.5rem', boxShadow: 'var(--cmds-g-shadow-level-notification)', width: '255px', height: '150px'}}>
                            Toasts, Snackbars, and other page notification level items.
                        </div>
                    </ElevationCategory>

                    <ElevationCategory categoryName="Overlay">
                        <div style={{background: '#fff', borderRadius: '6px', padding: '1.5rem', boxShadow: 'var(--cmds-g-shadow-level-overlay)', width: '605px', height: '150px'}}>
                            Interruptive elements like Dialog and DrinksMenu.
                        </div>
                    </ElevationCategory>
                </div>
            </div>
        </div>);

}

export {Elevation};