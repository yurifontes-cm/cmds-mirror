import React, {useEffect, useState} from 'react';
import './Writing.css';
import {PageHeading} from '../../components/PageHeading';
import {UsagePanel} from '../../components/UsagePanel';

const WordList = () => {
    useEffect(() => {
        document.title = `CMDS Website | Word list`;
    }, []);

    return (
        <div className="cmds-docs-writing-content-block cmds-docs-styled-links">
            <PageHeading
                title="Word list"
                introduction={
                    <span>
                        What we call various things in the product. While names here are presented in sentence case,
                        make sure to follow standard <a href="/#/writing/capitalization">capitalization</a> rules when
                        constructing your own sentences.
                    </span>
                }
            />
            <div className="cmds-docs-usage-panel-wrapper">
                <UsagePanel type="correct">
                    <ul className="cmds-docs-writing-list">
                        <li className="cmds-docs-writing-list__item">Email builder</li>
                        <li className="cmds-docs-writing-list__item">Ecommerce</li>
                        <li className="cmds-docs-writing-list__item">Journey designer</li>
                        <li className="cmds-docs-writing-list__item">Subscribe page</li>
                    </ul>
                </UsagePanel>
                <UsagePanel type="incorrect">
                    <ul className="cmds-docs-writing-list">
                        <li className="cmds-docs-writing-list__item">Email Builder, email designer</li>
                        <li className="cmds-docs-writing-list__item">E-commerce, eCommerce</li>
                        <li className="cmds-docs-writing-list__item">Journey builder</li>
                        <li className="cmds-docs-writing-list__item">Hosted subscribe form</li>
                    </ul>
                </UsagePanel>
            </div>
        </div>
    );
};

export {WordList};
