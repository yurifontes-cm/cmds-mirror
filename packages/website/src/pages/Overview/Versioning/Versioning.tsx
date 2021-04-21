import React, {useEffect, useState} from 'react';
import {Spacing} from '@cmds/spacing';
import './Versioning.css';
import {PageHeading} from '../../../components/PageHeading';
import {ContentList} from '../../../components/ContentList';
import {Highlight} from '../../../components/Highlight';
import {Link} from 'react-router-dom';


const Versioning = () => {
    useEffect(() => {
        document.title = 'CMDS Website | Versioning';
    }, []);

    return (
        <div className="cmds-docs-styled-links">
            <PageHeading
                title="Versioning"
                introduction="A guide to how we version components."
            />
            <div className="cmds-docs-constrained-column">
                <Spacing between="large" top="medium">
                    <Spacing between="base">
                        <h2 className="cmds-docs-heading-size-large">Visual changes</h2>

                        <p>
                           We have introduced a <Highlight>version</Highlight> property to each of our components that allows us to create a protected version of the styles in a component.
                        </p>

                        <ContentList
                            items={[
                                <li>
                                    <Highlight>current</Highlight> - is the version you&rsquo;ll see by default in any component.
                                </li>,
                                <li>
                                    <Highlight>next</Highlight> - is a version which will change the CSS enough that we need to be considerate about its roll out.
                                </li>,
                                <li>
                                    <Highlight>legacy</Highlight> - for when we are going to roll out a visual breaking change, we can sometimes choose to keep styles of the previous version here as a safety net.
                                </li>,
                            ]}
                        />

                        
                    </Spacing>

                    <Spacing between="base">
                        <h2 className="cmds-docs-heading-size-large">Behaviour and technical changes</h2>

                        <p>We use <a href="https://semver.org/">semantic versioning</a> for behaviour changes with components.</p>

                        
                    </Spacing>
                </Spacing>
            </div>
        </div>
    );
};


export {Versioning};