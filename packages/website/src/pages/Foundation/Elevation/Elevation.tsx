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

                <div className="cmds-docs-elevation-category-group">
                    <ElevationCategory categoryName="Panel">
                        <div className="cmds-docs-elevation-category-item cmds-docs-elevation-category-item--panel">
                            <p>The first layer of elevation grouping things on a page.</p>
                        </div>
                    </ElevationCategory>

                    <div className="cmds-docs-elevation-category-group__pair">
                        <ElevationCategory categoryName="Popup">
                            <div className="cmds-docs-elevation-category-item cmds-docs-elevation-category-item--popup">
                                Pickers, and popups.
                            </div>
                        </ElevationCategory>

                        <ElevationCategory categoryName="Menu">
                        <div className="cmds-docs-elevation-category-item cmds-docs-elevation-category-item--menu">
                            OverflowMenu and other navigation related items.
                        </div>
                        </ElevationCategory>
                    </div>

                    <ElevationCategory categoryName="Notification">
                        <div className="cmds-docs-elevation-category-item cmds-docs-elevation-category-item--notification">
                            Toasts, Snackbars, and other page notification level items.
                        </div>
                    </ElevationCategory>

                    <ElevationCategory categoryName="Overlay">
                        <div className="cmds-docs-elevation-category-item cmds-docs-elevation-category-item--overlay">
                            Interruptive elements like Dialog and DrinksMenu.
                        </div>
                    </ElevationCategory>
                </div>
            </div>
        </div>);

}

export {Elevation};