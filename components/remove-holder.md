RemoveHolder - a placeholder object that is temporarily added in place of a removable screen object when the (remove)[components.Container#remove] method is called. This is necessary to avoid skipping the **update** call for the next object in the parent's children array. To remove an object without adding a placeholder in its place, use the (removeWithoutHolder)[components.Container#removeWithoutHolder] method.

```

```
