import React, {Component, SyntheticEvent} from 'react';
import {Spacing} from '@cmds/spacing';
import {Banner} from '@cmds/banner';
import {Table, Tr, Th, Td} from '../src';
import {TickIcon, CloseCircleIcon} from '@cmds/icon';
import {Button} from '@cmds/button';
import {Choice} from '@cmds/choice';
import {OverflowMenu, OverflowMenuItem} from '@cmds/overflow-menu';
import {selectableTableData, tableActionsData} from './selectableTableData';


interface FavoriteTableState {
    favoritedRows: string[];
}

class FavoriteTable extends Component<{}, FavoriteTableState> {
    constructor(props) {
        super(props);

        this.state = {
            favoritedRows: [],
        };
    }

    onFavoriteChange = (rowId: string) => {
        const {favoritedRows} = this.state;
        const isRowFavorited = favoritedRows.includes(rowId);

        this.setState({
            favoritedRows: isRowFavorited
                ? favoritedRows.filter(id => id !== rowId)
                : [rowId, ...favoritedRows]
        });
    }

    render() {
        const {favoritedRows} = this.state;

        return (
            <React.Fragment>
                <Spacing below="large">
                    <Banner>
                        <p>Unfilled stars should be visible at all times</p>
                    </Banner>
                </Spacing>
                <Table appearance="data-table">
                    <thead>
                        <tr>
                            <Th textAlign="left" cellSpacing="none">Client</Th>
                            <Th textAlign="left">Operating system</Th>
                        </tr>
                    </thead>
                    <tbody>
                        <Tr
                            onSelect={() => console.log('clicked')}
                            onFavorite={() => this.onFavoriteChange('1')}
                            isFavoriteEnabled={true}
                            isFavorited={favoritedRows.includes('1')}
                            id="1"
                            href="https://cmds.campmon.com"
                        >
                            <Td verticalAlign="middle">AOL</Td>
                            <Td verticalAlign="middle">Windows 7</Td>
                        </Tr>
                        <Tr
                            onSelect={() => console.log('clicked')}
                            onFavorite={() => this.onFavoriteChange('2')}
                            isFavoriteEnabled={true}
                            isFavorited={favoritedRows.includes('2')}
                            id="2"
                            href="https://cmds.campmon.com"
                        >
                            <Td verticalAlign="middle">Gmail</Td>
                            <Td verticalAlign="middle">Windows 7</Td>
                        </Tr>
                        <Tr
                            onSelect={() => console.log('clicked')}
                            onFavorite={() => this.onFavoriteChange('3')}
                            isFavoriteEnabled={true}
                            isFavorited={favoritedRows.includes('3')}
                            id="3"
                            href="https://cmds.campmon.com"
                        >
                            <Td verticalAlign="middle">Google Apps</Td>
                            <Td verticalAlign="middle">Windows 7</Td>
                        </Tr>
                        <Tr
                            onSelect={() => console.log('clicked')}
                            onFavorite={() => this.onFavoriteChange('4')}
                            isFavoriteEnabled={true}
                            isFavorited={favoritedRows.includes('4')}
                            id="4"
                            href="https://cmds.campmon.com"
                        >
                            <Td verticalAlign="middle">Office 365</Td>
                            <Td verticalAlign="middle">Windows 7</Td>
                        </Tr>
                        <Tr
                            onSelect={() => console.log('clicked')}
                            onFavorite={() => this.onFavoriteChange('5')}
                            isFavoriteEnabled={true}
                            isFavorited={favoritedRows.includes('5')}
                            id="5"
                            href="https://cmds.campmon.com"
                        >
                            <Td verticalAlign="middle">Outlook.com</Td>
                            <Td verticalAlign="middle">Windows 7</Td>
                        </Tr>
                        <Tr
                            onSelect={() => console.log('clicked')}
                            onFavorite={() => this.onFavoriteChange('6')}
                            isFavoriteEnabled={true}
                            isFavorited={favoritedRows.includes('6')}
                            id="6"
                            href="https://cmds.campmon.com"
                        >
                            <Td verticalAlign="middle">Yahoo</Td>
                            <Td verticalAlign="middle">Windows 7</Td>
                        </Tr>
                    </tbody>
                </Table>
            </React.Fragment>
        );
    }
}

const favoriteTable = () => (
    <FavoriteTable />
);

class FavoriteSelectableTable extends Component<{}, FavoriteTableState> {
    constructor(props) {
        super(props);

        this.state = {
            favoritedRows: [],
        };
    }

    onFavoriteChange = (rowId: string) => {
        const {favoritedRows} = this.state;
        const isRowFavorited = favoritedRows.includes(rowId);

        this.setState({
            favoritedRows: isRowFavorited
                ? favoritedRows.filter(id => id !== rowId)
                : [rowId, ...favoritedRows]
        });
    }

    render() {
        const {favoritedRows} = this.state;

        return (
            <React.Fragment>
                <Spacing below="large">
                    <Banner>
                        <p>Unfilled stars should be visible at all times.</p>
                        <Spacing below="small"><p>The hidden cell for the checkbox needs to have a width of 0 so that the star is flush with the left edge:</p></Spacing>
                        <pre>&lt;Th width="0"&gt;&lt;span className="cmds-g-visuallyhidden"&gt;Select&lt;/span&gt;&lt;/Th&gt;</pre>
                    </Banner>
                </Spacing>
                <Table appearance="data-table">
                    <thead>
                        <tr>
                            <Th width="0" cellSpacing="none"><span className="cmds-g-visuallyhidden">Select</span></Th>
                            <Th textAlign="left" cellSpacing="none">Client</Th>
                            <Th textAlign="left">Operating system</Th>
                        </tr>
                    </thead>
                    <tbody>
                        <Tr
                            onSelect={() => console.log('clicked')}
                            onFavorite={() => this.onFavoriteChange('1')}
                            isFavoriteEnabled={true}
                            isFavorited={favoritedRows.includes('1')}
                            isSelectable={true}
                            isSelectableVisible={true}
                            id="1"
                            href="https://cmds.campmon.com"
                        >
                            <Td verticalAlign="middle">AOL</Td>
                            <Td verticalAlign="middle">Windows 7</Td>
                        </Tr>
                        <Tr
                            onSelect={() => console.log('clicked')}
                            onFavorite={() => this.onFavoriteChange('2')}
                            isFavoriteEnabled={true}
                            isFavorited={favoritedRows.includes('2')}
                            isSelectable={true}
                            isSelectableVisible={true}
                            id="2"
                            href="https://cmds.campmon.com"
                        >
                            <Td verticalAlign="middle">Gmail</Td>
                            <Td verticalAlign="middle">Windows 7</Td>
                        </Tr>
                        <Tr
                            onSelect={() => console.log('clicked')}
                            onFavorite={() => this.onFavoriteChange('3')}
                            isFavoriteEnabled={true}
                            isFavorited={favoritedRows.includes('3')}
                            isSelectable={true}
                            isSelectableVisible={true}
                            id="3"
                            href="https://cmds.campmon.com"
                        >
                            <Td verticalAlign="middle">Google Apps</Td>
                            <Td verticalAlign="middle">Windows 7</Td>
                        </Tr>
                        <Tr
                            onSelect={() => console.log('clicked')}
                            onFavorite={() => this.onFavoriteChange('4')}
                            isFavoriteEnabled={true}
                            isFavorited={favoritedRows.includes('4')}
                            isSelectable={true}
                            isSelectableVisible={true}
                            id="4"
                            href="https://cmds.campmon.com"
                        >
                            <Td verticalAlign="middle">Office 365</Td>
                            <Td verticalAlign="middle">Windows 7</Td>
                        </Tr>
                        <Tr
                            onSelect={() => console.log('clicked')}
                            onFavorite={() => this.onFavoriteChange('5')}
                            isFavoriteEnabled={true}
                            isFavorited={favoritedRows.includes('5')}
                            isSelectable={true}
                            isSelectableVisible={true}
                            id="5"
                            href="https://cmds.campmon.com"
                        >
                            <Td verticalAlign="middle">Outlook.com</Td>
                            <Td verticalAlign="middle">Windows 7</Td>
                        </Tr>
                        <Tr
                            onSelect={() => console.log('clicked')}
                            onFavorite={() => this.onFavoriteChange('6')}
                            isFavoriteEnabled={true}
                            isFavorited={favoritedRows.includes('6')}
                            isSelectable={true}
                            isSelectableVisible={true}
                            id="6"
                            href="https://cmds.campmon.com"
                        >
                            <Td verticalAlign="middle">Yahoo</Td>
                            <Td verticalAlign="middle">Windows 7</Td>
                        </Tr>
                    </tbody>
                </Table>
            </React.Fragment>
        );
    }
}

const favoriteSelectableTable = () => (
    <FavoriteSelectableTable />
);

const favoriteExamples = [
    {
        name: 'Default',
        category: 'Favorite',
        component: favoriteTable,
    },
    {
        name: 'Favorite and isSelectable',
        category: 'Favorite',
        component: favoriteSelectableTable,
    },
];

export {favoriteExamples};