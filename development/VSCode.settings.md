## Setting Up VSCode for Working with Thing-Editor

[VScode](https://code.visualstudio.com) - a code editor from Microsoft, recommended for game development in Thing-Editor. Thing-Editor has partial integration with this editor, making development more comfortable. You can download and install _VSCode_ from the [official VSCode website](https://code.visualstudio.com/download).

Thing-Editor automatically opens the source files of Components when you double-click on a component or when errors are detected in its source code. It is recommended to set up _VSCode_ as the default application for '.js' files.

When installing the game editor _Thing-Editor_ from the repository (see [Thing-Editor installation instructions](https://github.com/Megabyteceer/thing-editor#installation)), starter configuration files for _VSCode_ are created in the root folder _game_editor_here_. These files are just a recommended configuration; you can change them at your discretion later. In _VSCode_, you should open the folder _game_editor_here_ (File -> Open Folder) as a working project.

Before launching the game editor, you need to execute the command

```
node index.js n
```

in the folder _game_editor_here/thing-editor_ to start the server part of the editor.

To launch the game editor, you need to start the _Editor_ debug profile available in _VSCode_ in the debug panel.

<a id="debugging-setup" class="anchor" href="#debugging-setup" aria-hidden="true"></a>
To catch errors, you need to check "BREAKPOINTS -> Uncaught Exceptions" on the debugger tab in the _VSCode_ sidebar. Also, you may need to enable stopping on errors in the browser's Dev-Tools settings. At the same time, you should disable stopping on "caught exceptions" to avoid false triggers.

It is assumed that all game projects are located in the _games_ subfolder, where the test project _thing-project-example_ is installed. When opening a project in the game editor, settings are automatically added to the _VSCode_ configuration file, which hide the other projects from the file system tree so that their code does not interfere with development.

For highlighting [conditional compilation blocks](Custom-Components#tags), it is recommended to install the [blocks-highlighter](https://marketplace.visualstudio.com/items?itemName=VasiliyKostin.blocks-highlighter) extension, specially developed for working with thing-editor.

[<- Previous page](development/development/Fields-Overview.md)
[Next page ->](development/development/tileMapProcessor.md)

## Related Topics:

[General Information for Javascript Developer](Development-Basics)

[Development of Custom Components (game objects)](Custom-Components)

[VScode](https://code.visualstudio.com/download)

```

```
