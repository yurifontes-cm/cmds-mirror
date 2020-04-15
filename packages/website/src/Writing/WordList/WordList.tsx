import React, {PureComponent} from 'react';
import changelog from './changelog.md';
import ReactMarkdown from 'react-markdown';
import {Table, Th, Td} from '@cmds/table';
import {Box} from '@cmds/box';
import {Button} from '@cmds/button';
import {Feedback} from '~components/Feedback';
class WordList extends PureComponent {
    constructor(props) {
        super(props);
    }

    componentDidMount() {
        document.title = 'Word list | CMDS Website';
    }

    handleClick = targetId => () => {
        const scrollPos = document.querySelector(targetId).offsetTop;
        const scrollPad = 50;

        window.scrollTo({
            top: scrollPos - scrollPad,
            behavior: 'smooth',
        });
    };

    render() {
        return (
            <div className="c-content">
                <div className="doc-description">
                    <div className="cmds-grid cmds-grid--fluid cmds-grid--v-center cmds-grid--gutter-h">
                        <div className="cmds-grid__item">
                            <h1 className="doc-h1">Word list</h1>
                        </div>
                        <div className="cmds-grid__item cmds-grid--split">
                            <Feedback componentName="Word-list" />
                        </div>
                    </div>
                    <p>
                        What we call various things in the product. While names here are presented in sentence case, make sure to follow
                        standard <a href="/#/capitalization">capitalization</a> rules when constructing your own sentences.
                    </p>

                    <hr />

                    <Box appearance="dark"
                        className="cmds-spacing--inner-small cmds-spacing--outer-3x-large cmds-spacing--auto-large">
                        <div className="cmds-grid cmds-grid--h-space-between">
                            <div className="cmds-grid__item">
                                <Button appearance="link"
                                    onClick={this.handleClick('#a-e')}>
                                    A-E
                                </Button>
                            </div>
                            <div className="cmds-grid__item">
                                <Button appearance="link"
                                    onClick={this.handleClick('#f-j')}>
                                    F-J
                                </Button>
                            </div>
                            <div className="cmds-grid__item">
                                <Button appearance="link"
                                    onClick={this.handleClick('#k-o')}>
                                    K-O
                                </Button>
                            </div>
                            <div className="cmds-grid__item">
                                <Button appearance="link"
                                    onClick={this.handleClick('#p-t')}>
                                    P-T
                                </Button>
                            </div>
                            <div className="cmds-grid__item">
                                <Button appearance="link"
                                    onClick={this.handleClick('#u-z')}>
                                    U-Z
                                </Button>
                            </div>
                        </div>
                    </Box>

                    <Table>
                        <thead>
                            <tr>
                                <Th textAlign="left">Word</Th>
                                <Th textAlign="left">Don&rsquo;t use</Th>
                                <Th textAlign="left">Notes</Th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <Td className="c-table-section-heading"
                                    colspan="3"
                                    id="a-e">
                                    A&ndash;E
                                </Td>
                            </tr>
                            <tr>
                                <Td>Email builder</Td>
                                <Td>Email Builder, email designer</Td>
                                <Td />
                            </tr>
                            <tr>
                                <Td>Ecommerce</Td>
                                <Td>E-commerce, eCommerce</Td>
                                <Td />
                            </tr>
                            <tr>
                                <Td className="c-table-section-heading"
                                    colspan="3"
                                    id="f-j">
                                    F&ndash;J
                                </Td>
                            </tr>
                            <tr>
                                <Td>Journey designer</Td>
                                <Td>Journey builder</Td>
                                <Td />
                            </tr>
                            <tr>
                                <Td className="c-table-section-heading"
                                    colspan="3"
                                    id="k-o">
                                    K&ndash;O
                                </Td>
                            </tr>
                            <tr>
                                <Td className="c-table-section-heading"
                                    colspan="3"
                                    id="p-t">
                                    P&ndash;T
                                </Td>
                            </tr>
                            <tr>
                                <Td>Subscribe page</Td>
                                <Td>Hosted subscribe form</Td>
                                <Td />
                            </tr>
                            <tr>
                                <Td className="c-table-section-heading"
                                    colspan="3"
                                    id="u-z">
                                    U&ndash;Z
                                </Td>
                            </tr>
                        </tbody>
                    </Table>
                </div>

                <div className="doc-changelog cmds-spacing--auto-large cmds-spacing--inside-vertical-base">
                    <h2 className="cmds-heading-headline--large"
                        id="changelog">
                        Changelog
                    </h2>
                    <div className="c-changelog">
                        <ReactMarkdown className="c-changelog__content"
                            source={changelog} />
                    </div>
                </div>
            </div>
        );
    }
}

export {WordList};
