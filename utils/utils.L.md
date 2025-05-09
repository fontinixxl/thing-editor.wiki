# Localization Functions

Thing-Engine supports multilingualism for games developed within it.

For multilingualism, first, you need to add text resources in the [text resource editor.](editor.Text) After that, multilingual text can be used when editing scenes (the [translatableText](components.Text#translatableText) field of the [Text](components.Text) component), or from _javascript_.

Before using the **L** (localization) module in _javascript_ code, you need to import it as follows:

```javascript
import L from "thing-editor/js/engine/utils/l.js";
```

In the [callbacks editor](editor.Properties#call), this module is available at the path **'game.L'**

---

## Static Methods:

#### L(key : String, value1 : String, value2 : String)

**Return type:** String

Returns the localized text for the **key**. If the **value1** parameter is specified, its value will be inserted in place of the text combination **%d** (data), if present in the localized text. The **value2** parameter replaces **$s** (second data).

---

#### L.setCurrentLanguage(languageId : String)

Sets the current language for the game. The text in all existing text fields with the [translatableText](components.Text#translatableText) field set will be updated.

At the start of the game, the language is selected automatically according to the player's browser system language. If the game lacks localization for the browser's language, English (en) will be chosen as the default language.

---

#### L.has(key : String)

**Return type:** Boolean

Checks for the existence of the specified key in the translation table.

---

#### L.getCurrentLanguageId()

**Return type:** String

Returns the code of the current language.

---

#### L.getLanguagesList()

**Return type:** Array\<String\>

Returns a list of languages added to the project. More details: [Text Resource Editor](editor.Text)

[<- Previous page](../Lib.md)
[Next page ->](utils.Sound.md)

## Related Topics:

[General Information for Javascript Developer](Development-Basics)

```

```
