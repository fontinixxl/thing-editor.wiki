# Text Resources Window (Text Editor)

The _Text Resources_ window opens with the [Open Text Editor](editor.MainMenu#open-text-editor) button in the [main menu](editor.MainMenu) (shortcut Ctrl + E) and appears as shown in Fig. 1.

![Text Resources Editor](img/text-editor.jpg)

Fig. 1

This window displays a table of text resources available in the game.

The first column of the table displays _translation keys_, which are used to access the text by setting the [translatableText](#translatableText) field of the [Text](components.Text) component, or by calling the localization _javascript_ method [L](utils.L#lkey--string-value1--string-value2--string).

Clicking on a _translation key_ while holding the _Ctrl_ key copies the key to the clipboard. Double-clicking on a key opens a key renaming dialog, and right-clicking deletes the key from the table, with a prior confirmation request for key deletion.

Translation keys are grouped. Clicking on a group header collapses or expands the group. Keys are grouped by adding one or more prefixes to the key name, separated by a dot **"."**. For example: **settings.group1.text1**

The subsequent columns of the table contain editable text corresponding to the translation key for each language added to the game.

## Adding Translation Keys

At the top of the _Text Resources_ window, there is a green button **"+ Add translatable KEY..."**. Clicking it opens a dialog for entering the key name. By default, a prefix will be added to the input field if specified in the project settings [\_\_localesNewKeysPrefix](ProjectSettings#__localesnewkeysprefix--string). The key name must be unique and may contain a dot to group keys. After confirming the input, the new key will be added to the table, and the input focus will move to editing the text corresponding to the created key.

Once a translation key is added to the table, it becomes available for selection in the dropdown list of the [translatableText](#translatableText) field of the [Text](components.Text) component.

## Adding Languages

At the top of the _Text Resources_ window, there is a button **"+ Add language..."**. Clicking it opens a dialog for entering a two-letter language identifier. The browser supports automatic detection of the game language according to the player's preferred languages. If none of the player's preferred languages are present in the game, the default language set in the project settings [defaultLanguage](ProjectSettings#defaultlanguage--string) will be used.

Once a language is added to the table, it becomes available in the [language switch panel](editor.Viewport#language) in the [game screen window](editor.Viewport).

[<- Previous page](editor.Sounds.md)
[Next page ->](editor.Textures.md)

## Related topics:

[Game Editor Interface](editor.Overview)

[Text Field Text](components.Text)

[Switching the current language in the scene window](editor.Viewport#language)

```

```
