# Frontend

## Introduction

This page primarily focuses on explaining how we display the configuration data.

## Componenets

### `Card.svelte`

The main card component, mainly used to wrap its sub-components such as `<CardContent />`.

### `CardWindowBar.svelte`

The fake window bar component inside `<Card />` component. Its design philosophy follows retro, old-school Windows style.

### `CardContent.svelte`

The white box inside the card, containing the profile picture in the middle, the user's name below it, a short bio description at the bottom.

```typescript
type pfpUrl = string; // <img src={pfpUrl} ... />
type name = string; // <span>{name}</span>
type about = string; // <p>{about}</p>
```

### `LinkButton.svelte`

Basically a `<a></a>` (anchor) element wrapper, with its `href` pointing to the user's socials/platforms in a new tab, including the respective icon.

```typescript
interface Props {
  name: string;
  icon: Icon;
  url: string
}
```
