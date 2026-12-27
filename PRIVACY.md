# Privacy · 隐私说明

The app works only with fictional examples and announcements you enter or select. There is no location request, account lookup, post collection, private messaging or remote enrichment. The five-field schema rejects extra columns. It cannot remove personal information embedded in a title. **Clear list** clears the current local list, stars and local preferences. The counts report excludes titles, schedules, identifiers, topics, formats and favorites. The downloadable template always contains only fictional events. No report contains your original list. Even counts may reveal the size of a small group.

只处理内置虚构示例或你主动输入的公告。不会读取位置、收集社交帖子、关联身份或发送消息。额外字段会被拒绝，但标题中的个人信息无法自动识别。清空本地清单会删除该清单、收藏和偏好。导出只有四类数量，不包含活动名称、时间、标识、主题、参与方式或收藏。模板固定使用虚构活动。活动数量仍可能透露小组规模。

## Local data and browser controls

The standalone page has no external assets, telemetry endpoint or server dependency. Hosting providers can still observe requests for the initial page. Opening the downloaded HTML locally avoids the hosting step. Reloading or leaving clears application input. This does not guarantee secure erasure of OS buffers, browser restoration state, screenshots, extensions, input method history or downloaded files.

Usage counting is off by default. Enabling it stores a single local key `gather-radar.1.events` with UTC day buckets of three integers for opens, actions and exports. The app prunes older buckets on access after 30 days. Disable and erase deletes the key. The usage export includes only product ID, schema version and three combined totals. File downloads are unencrypted and require separate deletion. Keep private inputs and exports out of source control.

离线页没有外部依赖或遥测接口。托管平台仍可能记录首次访问请求。刷新或离开会清除应用中的输入，无法保证清除浏览器恢复状态、输入法、扩展、屏幕截图、操作系统缓存或下载文件。使用统计默认关闭。开启后仅在浏览器本地按 UTC 日期记录近 30 天的打开、操作与导出次数，访问时清理过期记录，关闭后删除。统计导出只含产品代号、格式版本与三项合计。下载文件未加密，请单独保管和清除。
