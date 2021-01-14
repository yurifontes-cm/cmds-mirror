import {render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import React from 'react';
import {Card} from './Card';
import {CardThumbnailIcon} from './CardThumbnailIcon';

describe('Card', () => {
    it('should render the custom actions slot', () => {
        const mockFn = jest.fn();
        const {container} = render(
            <Card
                id="seventh"
                title="Can I please have a hot dog?"
                customActionSlot={<div className="qa-custom-slot"><button className="qa-custom-button" onClick={mockFn}>custom button</button></div>}
                actions={[
                    {
                        id: "duplicate",
                        name: "Duplicate",
                        onClick: () => {
                            console.log("you clicked edit draft");
                        }
                    },
                    {
                        id: "duplicate-campaign",
                        name: "Duplicate",
                        onClick: () => {
                            console.log("you clicked duplicate campaign");
                        }
                    },
                    {
                        id: "delete-campaign",
                        name: "Delete",
                        onClick: () => {
                            console.log("you clicked delete");
                        }
                    }
                ]}
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2F4.bp.blogspot.com%2F-XcoKpsTT18w%2FT0ZvFJmspwI%2FAAAAAAAAAUk%2F0ox435iEntY%2Fs1600%2FCute%2BDog.jpg&f=1&nofb=1"
                href="https://cmds.campmon.com/"
            />
        );

        expect(container.querySelector('.qa-custom-slot')).toBeTruthy();
        fireEvent.click(container.querySelector('.qa-custom-button'));

        expect(mockFn).toHaveBeenCalled();

    });

    it('should set custom actions to always be visible', () => {
        const {container} = render(
            <Card
                id="seventh"
                title="Can I please have a hot dog?"
                customActionSlot={<div className="qa-custom-slot"><button className="qa-custom-button">custom button</button></div>}
                actions={[
                    {
                        id: "duplicate",
                        name: "Duplicate",
                        onClick: () => {
                            console.log("you clicked edit draft");
                        }
                    },
                    {
                        id: "duplicate-campaign",
                        name: "Duplicate",
                        onClick: () => {
                            console.log("you clicked duplicate campaign");
                        }
                    },
                    {
                        id: "delete-campaign",
                        name: "Delete",
                        onClick: () => {
                            console.log("you clicked delete");
                        }
                    }
                ]}
                isCustomActionsAlwaysVisible={true}
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2F4.bp.blogspot.com%2F-XcoKpsTT18w%2FT0ZvFJmspwI%2FAAAAAAAAAUk%2F0ox435iEntY%2Fs1600%2FCute%2BDog.jpg&f=1&nofb=1"
                href="https://cmds.campmon.com/"
            />
        );

        expect(container.querySelector('.is-custom-actions-always-visible')).toBeTruthy();

    })


    it('should render thumbnail if provided', () => {
        const {container} = render(
            <Card
                id="seventh"
                title="Can I please have a hot dog?"
                actions={[
                    {
                        id: "duplicate",
                        name: "Duplicate",
                        onClick: () => {
                            console.log("you clicked edit draft");
                        }
                    },
                    {
                        id: "duplicate-campaign",
                        name: "Duplicate",
                        onClick: () => {
                            console.log("you clicked duplicate campaign");
                        }
                    },
                    {
                        id: "delete-campaign",
                        name: "Delete",
                        onClick: () => {
                            console.log("you clicked delete");
                        }
                    }
                ]}
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2F4.bp.blogspot.com%2F-XcoKpsTT18w%2FT0ZvFJmspwI%2FAAAAAAAAAUk%2F0ox435iEntY%2Fs1600%2FCute%2BDog.jpg&f=1&nofb=1"
                href="https://cmds.campmon.com/"
            />
        );

        expect(container.querySelector('.cmds-card__thumbnail')).toBeTruthy();
    });

    it('should render qa hook', () => {
        const {container} = render(
            <Card
                id="seventh"
                title="Can I please have a hot dog?"
            />
        );

        expect(container.querySelector('.cmds-card')).toBeTruthy();
        expect(container.querySelector('.qa-card-seventh')).toBeTruthy();
    });

    it('should render thumbnail slot contents if provided', () => {
        const {container} = render(
            <Card
                id="seventh"
                title="Can I please have a hot dog?"
                thumbnailSlot={
                    <CardThumbnailIcon>
                        <svg width="50" height="42" xmlns="http://www.w3.org/2000/svg"><path d="M48 .5c-.621 0-1.5.94-1.5 1.62v37.76c0 .81.871 1.62 1.5 1.62s1.5-.81 1.5-1.62V2.12c0-.67-.871-1.62-1.5-1.62m-26.15 33h-3.087c-.668 0-.937-.275-1.206-.825l-2.29-5.91H7.482L5.2 32.674c-.13.408-.399.825-.937.825H1.038c-.4 0-.538-.133-.538-.408 0-.133 0-.275.13-.408l8.724-23.5c.13-.409.399-.684.936-.684h2.689c.537 0 .806.275.936.683l8.455 23.359c.13.133.13.275.13.408-.113.417-.251.55-.65.55zM11.754 13.77C12.255 11.574 8.5 23.5 8.5 23.5h6c.008 0-3.367-11.926-2.746-9.73zm29.173 19.337h-1.79c-1.78 0-2.605-.924-2.88-2.121h-.132c-.824 1.325-3.296 2.514-5.351 2.514-4.935 0-7.274-4.105-7.274-8.602 0-6.089 3.703-9.398 7.681-9.398 1.923 0 3.845 1.189 4.66 2.386l.275-1.06c0-.394.275-.796.682-.796h2.339c.408 0 .682.265.682.795v12.186c0 .53.133.795.275 1.06.133.128.274.128.407.128h.275c.408 0 .682.129.682.53v1.856c.15.393-.124.522-.531.522zM35.5 21.24c-.71-1.074-2.427-1.741-3.857-1.741-2.288 0-4.143 1.88-4.143 5.5 0 2.954 1.144 5.5 3.857 5.5 1.855 0 3.57-1.343 4.143-2.417V21.24z" fill="#8E9AAD"/></svg>
                    </CardThumbnailIcon>
                }
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2F4.bp.blogspot.com%2F-XcoKpsTT18w%2FT0ZvFJmspwI%2FAAAAAAAAAUk%2F0ox435iEntY%2Fs1600%2FCute%2BDog.jpg&f=1&nofb=1"
                href="https://cmds.campmon.com/"
            />
        );

        expect(container.querySelector('.cmds-card__thumbnail-icon-wrapper')).toBeTruthy();
    });

    it('should render loading state', () => {
        const {container} = render(
            <Card
                isLoading={true}
                id="seventh"
                title="Can I please have a hot dog?"
                thumbnailSlot={
                    <CardThumbnailIcon>
                        <svg width="50" height="42" xmlns="http://www.w3.org/2000/svg"><path d="M48 .5c-.621 0-1.5.94-1.5 1.62v37.76c0 .81.871 1.62 1.5 1.62s1.5-.81 1.5-1.62V2.12c0-.67-.871-1.62-1.5-1.62m-26.15 33h-3.087c-.668 0-.937-.275-1.206-.825l-2.29-5.91H7.482L5.2 32.674c-.13.408-.399.825-.937.825H1.038c-.4 0-.538-.133-.538-.408 0-.133 0-.275.13-.408l8.724-23.5c.13-.409.399-.684.936-.684h2.689c.537 0 .806.275.936.683l8.455 23.359c.13.133.13.275.13.408-.113.417-.251.55-.65.55zM11.754 13.77C12.255 11.574 8.5 23.5 8.5 23.5h6c.008 0-3.367-11.926-2.746-9.73zm29.173 19.337h-1.79c-1.78 0-2.605-.924-2.88-2.121h-.132c-.824 1.325-3.296 2.514-5.351 2.514-4.935 0-7.274-4.105-7.274-8.602 0-6.089 3.703-9.398 7.681-9.398 1.923 0 3.845 1.189 4.66 2.386l.275-1.06c0-.394.275-.796.682-.796h2.339c.408 0 .682.265.682.795v12.186c0 .53.133.795.275 1.06.133.128.274.128.407.128h.275c.408 0 .682.129.682.53v1.856c.15.393-.124.522-.531.522zM35.5 21.24c-.71-1.074-2.427-1.741-3.857-1.741-2.288 0-4.143 1.88-4.143 5.5 0 2.954 1.144 5.5 3.857 5.5 1.855 0 3.57-1.343 4.143-2.417V21.24z" fill="#8E9AAD"/></svg>
                    </CardThumbnailIcon>
                }
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2F4.bp.blogspot.com%2F-XcoKpsTT18w%2FT0ZvFJmspwI%2FAAAAAAAAAUk%2F0ox435iEntY%2Fs1600%2FCute%2BDog.jpg&f=1&nofb=1"
                href="https://cmds.campmon.com/"
            />
        );

        expect(container.querySelector('.cmds-spinner')).toBeTruthy();
        expect(container.querySelector('.cmds-card__thumbnail-link')).toBeTruthy();
    });

    it('should render Overflow menu if 2 or more actions are provided', () => {
        const {container} = render(
            <Card
                id="seventh"
                title="Can I please have a hot dog?"
                actions={[
                    {
                        id: "duplicate",
                        name: "Duplicate",
                        onClick: () => {
                            console.log("you clicked edit draft");
                        }
                    },
                    {
                        id: "duplicate-campaign",
                        name: "Duplicate",
                        onClick: () => {
                            console.log("you clicked duplicate campaign");
                        }
                    },
                    {
                        id: "delete-campaign",
                        name: "Delete",
                        onClick: () => {
                            console.log("you clicked delete");
                        }
                    }
                ]}
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2F4.bp.blogspot.com%2F-XcoKpsTT18w%2FT0ZvFJmspwI%2FAAAAAAAAAUk%2F0ox435iEntY%2Fs1600%2FCute%2BDog.jpg&f=1&nofb=1"
                href="https://cmds.campmon.com/"
            />
        );

        expect(container.querySelector('.cmds-overflow-menu')).toBeTruthy();
    });

    it('Overflow menu should display contents when opened', () => {
        const {container} = render(
            <Card
                id="seventh"
                title="Can I please have a hot dog?"
                actions={[
                    {
                        id: "duplicate",
                        name: "Duplicate",
                        onClick: () => {
                            console.log("you clicked edit draft");
                        }
                    },
                    {
                        id: "duplicate-campaign",
                        name: "Duplicate",
                        onClick: () => {
                            console.log("you clicked duplicate campaign");
                        }
                    },
                    {
                        id: "delete-campaign",
                        name: "Delete",
                        onClick: () => {
                            console.log("you clicked delete");
                        }
                    }
                ]}
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2F4.bp.blogspot.com%2F-XcoKpsTT18w%2FT0ZvFJmspwI%2FAAAAAAAAAUk%2F0ox435iEntY%2Fs1600%2FCute%2BDog.jpg&f=1&nofb=1"
                href="https://cmds.campmon.com/"
            />
        );

        fireEvent.click(container.querySelector('.cmds-overflow-menu__trigger .cmds-button__inner'));

        expect(container.querySelector('.cmds-overflow-menu__item')).toBeTruthy();
    });

    it('should render checkbox only when isSelectable is true and onSelect is supplied', () => {
        const {container} = render(
            <Card
                isSelectable={true}
                onSelect={() => {}}
                id="second"
                title="I Need A Woman"
                subtitle="Last edited 30 Dec 2019"
                actions={[
                    {
                        id: "star",
                        name: "Favorite",
                        onClick: () => {
                            console.log("you clicked favorite");
                        }
                    },
                    {
                        id: "download",
                        name: "Download images",
                        onClick: () => {
                            console.log("you clicked download images");
                        }
                    },
                    {
                        id: "delete",
                        name: "Delete",
                        onClick: () => {
                            console.log("you clicked delete");
                        },
                        isDestructiveAction: true
                    }
                ]}
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%3Fid%3DOIP.Inj6WkK4RX0EoWAcDiLLlQHaE6%26pid%3DApi&f=1"
                href="https://cmds.campmon.com/"
            >
                Paint it red and yellow, white, and don't forget the skull. Give it just some mellow vibes. Try not to make it dull. Give it time and she'll be all mine, just like Juliet
            </Card>
        );

        expect(container.querySelector('.cmds-card.is-selectable')).toBeTruthy();
        expect(container.querySelector('.cmds-card.is-selectable .cmds-choice')).toBeTruthy();
    });

    it('should hide overflow menu if actions hidden', () => {
        const {container} = render(
            <Card
                isSelectable={true}
                isActionsHidden={true}
                onSelect={() => {}}
                id="second"
                title="I Need A Woman"
                subtitle="Last edited 30 Dec 2019"
                actions={[
                    {
                        id: "star",
                        name: "Favorite",
                        onClick: () => {
                            console.log("you clicked favorite");
                        }
                    },
                    {
                        id: "download",
                        name: "Download images",
                        onClick: () => {
                            console.log("you clicked download images");
                        }
                    },
                    {
                        id: "delete",
                        name: "Delete",
                        onClick: () => {
                            console.log("you clicked delete");
                        },
                        isDestructiveAction: true
                    }
                ]}
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%3Fid%3DOIP.Inj6WkK4RX0EoWAcDiLLlQHaE6%26pid%3DApi&f=1"
                href="https://cmds.campmon.com/"
            >
                Paint it red and yellow, white, and don't forget the skull. Give it just some mellow vibes. Try not to make it dull. Give it time and she'll be all mine, just like Juliet
            </Card>
        );

        expect(container.querySelector('.cmds-card.is-selectable .cmds-card__overflow-actions-menu .cmds-overflow-menu')).toBeFalsy();
    });

    it('should show checkbox if isSelectableVisible is true', () => {
        const {container} = render(
            <Card
                isSelectable={true}
                isSelectableVisible={true}
                onSelect={() => {}}
                id="second"
                title="I Need A Woman"
                subtitle="Last edited 30 Dec 2019"
                actions={[
                    {
                        id: "star",
                        name: "Favorite",
                        onClick: () => {
                            console.log("you clicked favorite");
                        }
                    },
                    {
                        id: "download",
                        name: "Download images",
                        onClick: () => {
                            console.log("you clicked download images");
                        }
                    },
                    {
                        id: "delete",
                        name: "Delete",
                        onClick: () => {
                            console.log("you clicked delete");
                        },
                        isDestructiveAction: true
                    }
                ]}
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%3Fid%3DOIP.Inj6WkK4RX0EoWAcDiLLlQHaE6%26pid%3DApi&f=1"
                href="https://cmds.campmon.com/"
            >
                Paint it red and yellow, white, and don't forget the skull. Give it just some mellow vibes. Try not to make it dull. Give it time and she'll be all mine, just like Juliet
            </Card>
        );

        expect(container.querySelector('.cmds-card.is-selectable.is-selectable--visible')).toBeTruthy();
        expect(container.querySelector('.cmds-card.is-selectable.is-selectable--hidden')).toBeFalsy();
    });

    it('should hide checkbox if isSelectableVisible is false', () => {
        const {container} = render(
            <Card
                isSelectable={true}
                isSelectableVisible={false}
                onSelect={() => {}}
                id="second"
                title="I Need A Woman"
                subtitle="Last edited 30 Dec 2019"
                actions={[
                    {
                        id: "star",
                        name: "Favorite",
                        onClick: () => {
                            console.log("you clicked favorite");
                        }
                    },
                    {
                        id: "download",
                        name: "Download images",
                        onClick: () => {
                            console.log("you clicked download images");
                        }
                    },
                    {
                        id: "delete",
                        name: "Delete",
                        onClick: () => {
                            console.log("you clicked delete");
                        },
                        isDestructiveAction: true
                    }
                ]}
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse4.mm.bing.net%2Fth%3Fid%3DOIP.Inj6WkK4RX0EoWAcDiLLlQHaE6%26pid%3DApi&f=1"
                href="https://cmds.campmon.com/"
            >
                Paint it red and yellow, white, and don't forget the skull. Give it just some mellow vibes. Try not to make it dull. Give it time and she'll be all mine, just like Juliet
            </Card>
        );

        expect(container.querySelector('.cmds-card.is-selectable.is-selectable--visible')).toBeFalsy();
        expect(container.querySelector('.cmds-card.is-selectable.is-selectable--hidden')).toBeTruthy();
    });

    it('should show favorite star and it should trigger onFavorite func', () => {
        const testFn = jest.fn();
        const {container} = render(
            <Card
                id="favorite"
                isFavoriteEnabled={true}
                onFavorite={testFn}
            />
        );

        expect(container.querySelector('.cmds-card__favorite-input')).toBeTruthy();
        expect(container.querySelector('.cmds-card__favorite-styled')).toBeTruthy();

        fireEvent.click(container.querySelector('.cmds-card__favorite-input'));

        expect(testFn).toHaveBeenCalled();
    });


    it('should show highlighted color when isHighlighted is true', () => {
        const testFn = jest.fn();
        const {container} = render(
            <Card
                id="highlight"
                isHighlighted={true}
            />
        );

        expect(container.querySelector('.cmds-card.is-highlighted')).toBeTruthy();
    });
});

describe('Card layout variants', () => {
    it('should render gallery layout and title should not be linked', () => {
        const {container} = render(
            <Card
                id="first"
                title="Can I please have a hot dog?"
                layout="gallery"
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2F4.bp.blogspot.com%2F-XcoKpsTT18w%2FT0ZvFJmspwI%2FAAAAAAAAAUk%2F0ox435iEntY%2Fs1600%2FCute%2BDog.jpg&f=1&nofb=1"
                href="https://cmds.campmon.com/"
            />
        );

        expect(container.querySelector('.cmds-card.cmds-card--layout-gallery')).toBeTruthy();
        expect(container.querySelector('.cmds-card__title-link')).toBeFalsy();
    });

    it('should render full width', () => {
        const {container} = render(
            <Card
                id="first"
                title="Can I please have a hot dog?"
                layout="full-width"
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2F4.bp.blogspot.com%2F-XcoKpsTT18w%2FT0ZvFJmspwI%2FAAAAAAAAAUk%2F0ox435iEntY%2Fs1600%2FCute%2BDog.jpg&f=1&nofb=1"
                href="https://cmds.campmon.com/"
            />
        );

        expect(container.querySelector('.cmds-card.cmds-card--layout-full-width')).toBeTruthy();
    });
});

describe('Card thumbnailSize variants', () => {
    it('should render small thumbnail size', () => {
        const {container} = render(
            <Card
                id="first"
                title="Can I please have a hot dog?"
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2F4.bp.blogspot.com%2F-XcoKpsTT18w%2FT0ZvFJmspwI%2FAAAAAAAAAUk%2F0ox435iEntY%2Fs1600%2FCute%2BDog.jpg&f=1&nofb=1"
                href="https://cmds.campmon.com/"
            />
        );

        expect(container.querySelector('.cmds-card.cmds-card--thumbnail-size-small')).toBeTruthy();
        expect(container.querySelector('.cmds-card__title .cmds-g-line-clamp')).toBeTruthy();
    });

    it('should render medium thumbnail size', () => {
        const {container} = render(
            <Card
                id="first"
                thumbnailSize="medium"
                title="Can I please have a hot dog?"
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2F4.bp.blogspot.com%2F-XcoKpsTT18w%2FT0ZvFJmspwI%2FAAAAAAAAAUk%2F0ox435iEntY%2Fs1600%2FCute%2BDog.jpg&f=1&nofb=1"
                href="https://cmds.campmon.com/"
            />
        );

        expect(container.querySelector('.cmds-card.cmds-card--thumbnail-size-medium')).toBeTruthy();
        expect(container.querySelector('.cmds-card__title .cmds-g-line-clamp')).toBeTruthy();
    });

    it('should render large thumbnail size', () => {
        const {container} = render(
            <Card
                id="first"
                thumbnailSize="large"
                title="Can I please have a hot dog?"
                thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2F4.bp.blogspot.com%2F-XcoKpsTT18w%2FT0ZvFJmspwI%2FAAAAAAAAAUk%2F0ox435iEntY%2Fs1600%2FCute%2BDog.jpg&f=1&nofb=1"
                href="https://cmds.campmon.com/"
            />
        );

        expect(container.querySelector('.cmds-card.cmds-card--thumbnail-size-large')).toBeTruthy();
        expect(container.querySelector('.cmds-card__title .cmds-g-single-line-clamp')).toBeTruthy();
        expect(container.querySelector('.cmds-card__title .cmds-g-line-clamp')).toBeFalsy();
    });
});