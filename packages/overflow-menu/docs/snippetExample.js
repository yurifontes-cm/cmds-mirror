const example = [{
    name: 'OverflowMenu',
    snippet:  `
    <OverflowMenu  
        id="example-overflow"
        position="left"
    >   
        <OverflowMenuItem
            id="example-item-1"
            onClick={() => console.log('Copy')}
        >
            Copy
        </OverflowMenuItem>
        <OverflowMenuItem
            id="example-item-2" 
            hasDivider={true} 
            onClick={() => console.log('Rename')}
        >
            Rename
        </OverflowMenuItem> 
        <OverflowMenuItem
            isDestructiveAction={true}
            id="example-item-3"
            onClick={() => console.log('Delete')}
        >
            Delete
        </OverflowMenuItem>
    </OverflowMenu>`,
}];

module.exports = example;