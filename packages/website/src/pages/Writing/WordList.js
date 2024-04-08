import React, {useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
import {PageHeading} from '../../components/PageHeading';
import {UsagePanel} from '../../components/UsagePanel';

const WordList = () => {
    useEffect(() => {
        document.title = `CMDS Website | Word list`;
    }, []);

    return (
        <div className="cmds-docs-styled-links">
            <PageHeading
                title="Word list"
                introduction={
                    <span>
                        What we call various things in the product. While names here are presented in sentence case,
                        make sure to follow standard <Link to="/writing/capitalization">capitalization</Link> rules when
                        constructing your own sentences.
                    </span>
                }
            />
            <div className="cmds-docs-usage-panel-wrapper cmds-docs-typography">
                <UsagePanel type="correct">
                    <ul>
                        <li>Email builder</li>
                        <li>Ecommerce</li>
                        <li>Journey designer</li>
                        <li>Subscribe page</li>
                    </ul>
                </UsagePanel>
                <UsagePanel type="incorrect">
                    <ul>
                        <li>Email Builder, email designer</li>
                        <li>E-commerce, eCommerce</li>
                        <li>Journey builder</li>
                        <li>Hosted subscribe form</li>
                    </ul>
                </UsagePanel>
            </div>
        </div>
    );
};

export {WordList};
