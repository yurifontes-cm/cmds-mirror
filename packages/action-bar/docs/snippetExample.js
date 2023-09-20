const example = [{
    name: 'ActionBar',
    snippet: `
    <ActionBar
        descriptionSlot={
            <React.Fragment>
                <div>1 campaign selected</div>
                <div>
                    <Button
                        appearance="link"
                        id="select-all"
                        onClick={() => {
                            console.log('Clicked the action');
                        }}>
                        Select all
                    </Button>
                </div>
            </React.Fragment>
        }
        actionSlot={[
            <ActionBarButton
                icon={<CopyIcon size="base" />}
                text="Copy"
                onClick={() => {
                    console.log('Copy button clicked');
                }}
            />,
            <ActionBarButton
                icon={<DeleteIcon size="base" />}
                text="Delete"
                onClick={() => {
                    console.log('Delete button clicked');
                }}
            />,
        ]}
    />`
}];

module.exports = example;