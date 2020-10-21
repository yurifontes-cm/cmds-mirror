import React, {Component} from 'react';
import {Card, CardThumbnailIcon} from '../src/index';
import {StarIcon, CloseIcon, DownloadIcon} from '@cmds/icon';
import {Tooltip} from '@cmds/tooltip';
import {CardLayout} from '@cmds/card-layout';


const ABTestIcon = () => (
    <div className="c-ab-test-icon">
        <span className="cmds-g-visuallyhidden">A/B test campaign</span>
        <div aria-hidden="true" className="c-ab-test-icon__inner">
            <span />
            <span />
        </div>
    </div>
);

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

const CardAllOptions = () => (
    <Card
        id="first"
        title="This is very much a Box in disguise with a dog thumbnail"
        titleIcon={<ABTestIcon />}
        subtitle="Last edited 21 Oct 2019"
        actions={genericCardActions(1)}
        thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.backpacker.com%2F.image%2Ft_share%2FMTU2Mzk0NDU5ODQ2NjgxOTAz%2F23158166954_7643010070_k.jpg&f=1&nofb=1"
        href="https://cmds.campmon.com/">
        Supporting text woop dee doo dddoooon’t sit down ’cause I’ve moved your chair
    </Card>
);


const CardNoSuppText = () => (
    <Card
        id="second"
        title="Card no supp text"
        subtitle="Last edited 21 Oct 2019"
        actions={genericCardActions(1)}
        thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fwww.wikihow.com%2Fimages%2F6%2F64%2FStop-a-Dog-from-Jumping-Step-6-Version-2.jpg&f=1&nofb=1"
        href="https://cmds.campmon.com/"
    />
);


const CardThumbnailSlot = () => (
    <div className="c-card-thumbnail-slot">
        <Card
            id="party"
            title="Party time 109"
            subtitle="Last edited 20 Oct 2019"
            actions={genericCardActions(1)}
            thumbnailSlot={
                <CardThumbnailIcon>
                    <svg width="50" height="42" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M48 .5c-.621 0-1.5.94-1.5 1.62v37.76c0 .81.871 1.62 1.5 1.62s1.5-.81 1.5-1.62V2.12c0-.67-.871-1.62-1.5-1.62m-26.15 33h-3.087c-.668 0-.937-.275-1.206-.825l-2.29-5.91H7.482L5.2 32.674c-.13.408-.399.825-.937.825H1.038c-.4 0-.538-.133-.538-.408 0-.133 0-.275.13-.408l8.724-23.5c.13-.409.399-.684.936-.684h2.689c.537 0 .806.275.936.683l8.455 23.359c.13.133.13.275.13.408-.113.417-.251.55-.65.55zM11.754 13.77C12.255 11.574 8.5 23.5 8.5 23.5h6c.008 0-3.367-11.926-2.746-9.73zm29.173 19.337h-1.79c-1.78 0-2.605-.924-2.88-2.121h-.132c-.824 1.325-3.296 2.514-5.351 2.514-4.935 0-7.274-4.105-7.274-8.602 0-6.089 3.703-9.398 7.681-9.398 1.923 0 3.845 1.189 4.66 2.386l.275-1.06c0-.394.275-.796.682-.796h2.339c.408 0 .682.265.682.795v12.186c0 .53.133.795.275 1.06.133.128.274.128.407.128h.275c.408 0 .682.129.682.53v1.856c.15.393-.124.522-.531.522zM35.5 21.24c-.71-1.074-2.427-1.741-3.857-1.741-2.288 0-4.143 1.88-4.143 5.5 0 2.954 1.144 5.5 3.857 5.5 1.855 0 3.57-1.343 4.143-2.417V21.24z"
                            fill="#8E9AAD"
                        />
                    </svg>
                </CardThumbnailIcon>
            }
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2F4.bp.blogspot.com%2F-XcoKpsTT18w%2FT0ZvFJmspwI%2FAAAAAAAAAUk%2F0ox435iEntY%2Fs1600%2FCute%2BDog.jpg&f=1&nofb=1"
            href="https://cmds.campmon.com/"
        />
    </div>
);

const CardLinksOverflowMenu = () => (
    <Card
        id="seventh"
        title="Can I please have a hot dog?"
        actions={genericCardActions(1)}
        thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2F4.bp.blogspot.com%2F-XcoKpsTT18w%2FT0ZvFJmspwI%2FAAAAAAAAAUk%2F0ox435iEntY%2Fs1600%2FCute%2BDog.jpg&f=1&nofb=1"
        href="https://cmds.campmon.com/"
    />
);

const CardNoThumbnail = () => (
    <Card
        id="fifth"
        title="I have no thumbnail. leave me alone"
        subtitle="Last edited 14 Oct 2019"
        actions={genericCardActions(1)}
        href="https://cmds.campmon.com/"
    />
);

const CardNoActions = () => (
    <Card
        id="eighth"
        title="no menu no taco 🌮"
        subtitle="Last edited 11 Sep 2019"
        thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%3Fid%3DOIP.Kdcfg93JXy4O0lFC4s-AqwHaEh%26pid%3DApi&f=1"
        href="https://cmds.campmon.com/"
    />
);

const CardThumbnailTitle = () => (
    <Card
        id="sixth"
        title="Just want more dogs"
        thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%3Fid%3DOIP.AcmoJQ90otQQWdABrpJsBwHaE7%26pid%3DApi&f=1"
        href="https://cmds.campmon.com/"
    />
);

const CardTallThumbnail = () => (
    <Card id="sixth" title="Kittens" thumbnailUrl="https://placekitten.com/200/800" href="https://cmds.campmon.com/" />
);

const TemplateThumbnail = () => (
    <Card
        id="sixth"
        title="Template image"
        thumbnailUrl="https://img.createsend1.com/static/ed/m/k/screenshot-465x570.jpg"
        href="https://cmds.campmon.com/"
    />
);

const CardThumbnailTitleActions = () => (
    <Card
        id="seventh"
        title="Can I please have a hot dog?"
        actions={genericCardActions(1)}
        thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2F4.bp.blogspot.com%2F-XcoKpsTT18w%2FT0ZvFJmspwI%2FAAAAAAAAAUk%2F0ox435iEntY%2Fs1600%2FCute%2BDog.jpg&f=1&nofb=1"
        href="https://cmds.campmon.com/"
    />
);

const CardTruncatedTitle = () => (
    <CardLayout>
        <Card
            id="spook-1"
            title="Spooky pumpkin patterns to try this Halloween season"
            subtitle="Last edited 11 Sep 2019"
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%3Fid%3DOIP.Bd0AWNGvO1rD8RiRI62hvwHaE9%26pid%3DApi&f=1"
            actions={genericCardActions(1)}
            href="https://cmds.campmon.com/"
        />
        <Card
            id="spook-2"
            title="Are you afraid of the dark? Do you like pumpkins? Take this quiz and find out!"
            subtitle="Last edited 11 Sep 2019"
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fmedia.beam.usnews.com%2Fe1%2Feb%2F990c715d4ab6a0aa4b42efa45704%2F161004-halloweenpumpkins-stock.jpg&f=1&nofb=1"
            actions={genericCardActions(2)}
            href="https://cmds.campmon.com/"
        />
        <Card
            id="spook-3"
            title="How to get the best treats this trick-or-treat season, guaranteed"
            subtitle="Last edited 11 Sep 2019"
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse3.mm.bing.net%2Fth%3Fid%3DOIP.A71xI-jINUfZ6ybzifFcjgHaEo%26pid%3DApi&f=1"
            actions={genericCardActions(3)}
            href="https://cmds.campmon.com/"
        />
        <Card
            id="spook-4"
            title="Don’t miss Disneyland Halloween celebrations"
            subtitle="Last edited 11 Sep 2019"
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%3Fid%3DOIP.mjCaCIPeEPjc7UnZklK4MAHaEE%26pid%3DApi&f=1"
            actions={genericCardActions(4)}
            href="https://cmds.campmon.com/"
        />
        <Card
            id="spook-5"
            title="Spooky sights, create your own spooky pumpkins and cakepops, and more!"
            subtitle="Last edited 11 Sep 2019"
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%3Fid%3DOIP.CSYI9NiA9Caj2h1aKtvXswHaER%26pid%3DApi&f=1"
            actions={genericCardActions(5)}
            href="https://cmds.campmon.com/"
        />
        <Card
            id="spook-6"
            title="Our top 10 Halloween movies to watch this year"
            subtitle="Last edited 11 Sep 2019"
            thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse3.mm.bing.net%2Fth%3Fid%3DOIP.ObSWJrpQqIvn_xkFz7toOAHaNK%26pid%3DApi&f=1"
            actions={genericCardActions(6)}
            href="https://cmds.campmon.com/"
        />
    </CardLayout>
);

const CardHighlighted = () => (
    <Card
        id="highlighted"
        isHighlighted={true}
        title="I bless the rains down in Africa"
        actions={genericCardActions(1)}
        thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fwww.wikihow.com%2Fimages%2F6%2F64%2FStop-a-Dog-from-Jumping-Step-6-Version-2.jpg&f=1&nofb=1"
        href="https://cmds.campmon.com/"
    />
);

export const cardExamples = [
     {
        name: 'All options',
        category: 'Card',
        component: CardAllOptions,
    },
    {
        name: 'No supplementary text',
        category: 'Card',
        component: CardNoSuppText,
    },
    {
        name: 'No thumbnail',
        category: 'Card',
        component: CardNoThumbnail,
    },
    {
        name: 'No actions or icons',
        category: 'Card',
        component: CardNoActions,
    },
    {
        name: 'Thumbnail and title only',
        category: 'Card',
        component: CardThumbnailTitle,
    },
    {
        name: 'Tall thumbnail',
        category: 'Card',
        component: CardTallThumbnail,
    },
    {
        name: 'Template thumbnail',
        category: 'Card',
        component: TemplateThumbnail,
    },
    {
        name: 'Thumbnail, title and actions',
        category: 'Card',
        component: CardThumbnailTitleActions,
    },
    {
        name: 'Truncated title',
        category: 'Card',
        component: CardTruncatedTitle,
    },
    {
        name: 'Thumbnail slot',
        category: 'Card',
        component: CardThumbnailSlot,
    },
    {
        name: 'Links or href for Overflow menu',
        category: 'Card',
        component: CardLinksOverflowMenu,
    },
    {
        name: 'Default',
        category: 'Highlighted',
        component: CardHighlighted,
    },
];