# jellyfin-music-organizer
Simple script with just one dependency to sort your songs as Jellyfin likes

To install dependencies:

```bash
bun install
```

Create `music` folder and put your songs inside of it.

To run:

```bash
bun run index.ts
```

All of your songs will be now organized in the following way (as liked by Jellyfin): 
`
output/
 |- Artist1/
 |  |- Song1.m4a
 |  |- Song2.m4a
 |- Artist2/
 |  |- Song3.m4a
 |  |- Song4.m4a
`

