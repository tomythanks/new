# Zernio for Path of the Heart (API v2)

One place for how POH posts through Zernio. Other files link here. Checked against docs.zernio.com on 2026-12-26.

- POH uses the **Zernio connector** signed in to the POH account. prompt2render has its own Zernio account and script: never mix them.
- YouTube `pathoftheheartusa`: `6b2230bf4f53adde94e0cc77`. Pinterest `Pathofthe_Heart_`: `6b222fe4e4987315ae23b777`. Check both with the account list before posting.
- Post and account ids are the same in v1 and v2. Posts already scheduled stay as they are: never recreate them because of the v2 move.

## Which version is connected?
Look at the tool names. `create_post` = v2 (`https://mcp.zernio.com/v2/mcp`). `posts_create` = v1 (`https://mcp.zernio.com/mcp`), which works until it starts serving v2 on 2027-03-07.

| Job | v2 tool | v1 tool |
|---|---|---|
| Accounts | `list_accounts` | `accounts_list` |
| List posts | `list_posts` | `posts_list` |
| Read one post | `get_post` | `posts_get` |
| Check a media URL | `validate_media` | `validate_media` |
| Create a post | `create_post` | `posts_create`; `posts_create_post` through `call_tool` for a board, link or cover |
| Delete a post | `delete_post` | `posts_delete` |
| Anything else | `search_operations`, then `call_operation` | `search_tools`, then `call_tool` |

## v2: YouTube Short
Pass this as `body` of `create_post`. `scheduledFor` is an exact time, so `schedule_minutes` is gone.

```json
{
  "content": "DESCRIPTION WITH THE PRODUCT OR LIST URL",
  "mediaItems": [{"type": "video", "url": "https://raw.githubusercontent.com/tomythanks/new/COMMIT_SHA/videos/SLUG/FILE.mp4"}],
  "scheduledFor": "2027-01-20T21:00:00+07:00",
  "timezone": "Asia/Ho_Chi_Minh",
  "platforms": [{
    "platform": "youtube",
    "accountId": "6b2230bf4f53adde94e0cc77",
    "platformOptions": {"title": "TITLE UP TO 100 CHARACTERS #shorts", "visibility": "public", "categoryId": "22", "madeForKids": false}
  }]
}
```

Optional in `platformOptions`: `thumbnailUrl` (cover), `firstComment`, `containsSyntheticMedia`.

## v2: Pinterest video pin
Same body, with this entry in `platforms`:

```json
{
  "platform": "pinterest",
  "accountId": "6b222fe4e4987315ae23b777",
  "platformOptions": {"title": "UP TO 100 CHARACTERS", "boardId": "NUMERIC BOARD ID", "link": "https://FULL-URL", "thumbnailUrl": "https://COVER.jpg"}
}
```

Always send `boardId`; without it the pin goes to the default board. No short links: Pinterest refuses them.

## v2 rules
1. A field v2 does not know returns `400 unknown_field`. Do not send v1 names such as `platformSpecificData`, `schedule_minutes` or `page`.
2. List with `cursor` and `limit` (max 100). Follow `pagination.nextCursor` until `hasMore` is false. A filtered page can be short or empty and still have more after it.
3. Send one `idempotencyKey` per post, and the same key and body on a retry. After any interruption, list posts before creating again.
4. `409 duplicate_content` means the same content went to the same account within 24 hours: the post exists, so look it up instead of retrying.
5. Publish now and other long jobs return `202`: follow them with `get_job` until `succeeded` or `failed`. A scheduled post needs no job.
6. Retry an error only when `error.retryable` is true.
7. Read every new post back with `get_post`: status `scheduled`, right account, time, title and link.
