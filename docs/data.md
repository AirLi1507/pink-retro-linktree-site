# Data

## Introduction

This page centers around how we obtain and parse the configuration data, then exporting them for the frontend.

```typescript
import config from "../../config.json";
```

After importing the master configuration JSON, we then create constant variables.

```typescript
const title: string = config.title;
const name: string = config.name;
const about: string = config.about;
```

Then, for `config.links[i].icon`, we use a `Map`, `iconMap` to lookup the actual icon component from `@tabler/icons-svelte-runes`.

```typescript
const iconMap: Record<string, Icon> = {
  github: IconvBrandGithub // Example for the Github icon.
};

const links = { name: string; icon: Icon; url: string }[] =
  config.link
    .map((i)=>({ name: i.name, icon: iconMap[i.icon], url: i.url }))
```
