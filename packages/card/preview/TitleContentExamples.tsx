import React, {Component} from 'react';
import {Card, CardThumbnailIcon} from '../src/index';
import {StarIcon, CloseIcon, DownloadIcon} from '@cmds/icon';
import {Tooltip} from '@cmds/tooltip';
import {CardLayout} from '@cmds/card-layout';


const genericCardActions = (id: number) => [
    {
        id: 'duplicate',
        name: 'Duplicate',
        onClick: () => {
            console.log('you clicked duplicate: ', id);
        },
    },
    {
        id: 'design-spam-test',
        name: 'Run a design and spam test',
        onClick: () => {
            console.log('you clicked run a design and spam test:', id);
        },
    },
    {
        id: 'delete-campaign',
        name: 'Delete',
        onClick: () => {
            console.log('you clicked delete:', id);
        },
        isDestructiveAction: true,
    },
]

const iconCardActions = (id: number) => [
    {
        id: 'star',
        name: 'Favorite',
        onClick: () => {
            console.log('you clicked favorite');
        },
        iconSlot: <StarIcon size="24" />,
    },
    {
        id: 'download',
        name: 'Download images',
        onClick: () => {
            console.log('you clicked download images');
        },
        iconSlot: <DownloadIcon size="24" />,
    },
    {
        id: 'delete',
        name: 'Delete',
        onClick: () => {
            console.log('you clicked delete');
        },
        isDestructiveAction: true,
        iconSlot: <CloseIcon size="24" />,
    },
]


const CardWithTitleContent = () => {
    return (
        <Card
            id="first"
            title="This is a Box in disguise"
            subtitle="Last edited 21 Oct 2019"
            actions={genericCardActions(1)}
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.backpacker.com%2F.image%2Ft_share%2FMTU2Mzk0NDU5ODQ2NjgxOTAz%2F23158166954_7643010070_k.jpg&f=1&nofb=1"
            href="https://cmds.campmon.com/">
            Supporting text woop dee doo dddoooon’t sit down ’cause I’ve moved your chair
        </Card>
    );
};


const CardWithWBRTitleContent = () => {
    // This_is_very_much_a_Box_in_disguise_with_a_dog_thumbnail
    return (
        <Card
            id="first"
            title="This is a Box in disguise"
            titleContent={
                <React.Fragment>
                    This_
                    <wbr />
                    is_
                    <wbr />
                    very_
                    <wbr />
                    much_
                    <wbr />
                    a_
                    <wbr />
                    Box_
                    <wbr />
                    in_
                    <wbr />
                    disguise_
                    <wbr />
                    with_
                    <wbr />
                    a_
                    <wbr />
                    dog_
                    <wbr />
                    thumbnail
                </React.Fragment>
            }
            subtitle="Last edited 21 Oct 2019"
            actions={genericCardActions(1)}
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.backpacker.com%2F.image%2Ft_share%2FMTU2Mzk0NDU5ODQ2NjgxOTAz%2F23158166954_7643010070_k.jpg&f=1&nofb=1"
            href="https://cmds.campmon.com/"
        >
            Supporting text woop dee doo dddoooon’t sit down ’cause I’ve moved your chair
        </Card>
    );
}

const CardWithNastyTitleContent = () => {
    return (
        <Card
            id="first"
            title="This is a Box in disguise"
            titleContent={<span><strong>hi</strong> how<wbr /> are you<div>bad</div></span>}
            subtitle="Last edited 21 Oct 2019"
            actions={genericCardActions(1)}
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.backpacker.com%2F.image%2Ft_share%2FMTU2Mzk0NDU5ODQ2NjgxOTAz%2F23158166954_7643010070_k.jpg&f=1&nofb=1"
            href="https://cmds.campmon.com/">
            Supporting text woop dee doo dddoooon’t sit down ’cause I’ve moved your chair
        </Card>
    );
}



export const titleContentExamples = [
     {
        name: 'Title content',
        category: 'Title content',
        component: CardWithTitleContent,
    },
    {
        name: 'Nasty title content',
        category: 'Title content',
        component: CardWithNastyTitleContent,
    },
    {
        name: 'Card with WBR',
        category: 'Title content',
        component: CardWithWBRTitleContent,
    },
]