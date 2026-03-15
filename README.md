# FormatLink

Chrome extension for formatting the current page url into various link formats.

## Motivation

I often want to copy the current web page url and title and format it into a markdown link, org mode link, tiddlywiki link, etc. Previously I used a bookmarklet for this, but websites often block copying to clipboard, and they also often block making a popup (which I would use to manually select and copy the formatted link). To get around these permission issues (and make a nicer UI), I built a simple chrome extension. Websites can't stop us from using a chrome extension!

## Features

List of link formats supported:

* markdown
* Org
* TiddlyWiki
* HTML anchor tag

### notes

TiddlyWiki button will replace any pipe characters in the title with hypens. This is because the TiddlyWiki link format relies on the pipe character as a separator, and so the link will break if the title has a pipe in it. FormatLink will take a title like "foo | bar" and turn it into `[[foo - bar|<url>]]`.
