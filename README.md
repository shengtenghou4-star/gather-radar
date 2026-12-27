# Gather Radar · 同行活动雷达

**[Live demo · 在线体验](https://shengtenghou4-star.github.io/gather-radar/)** · [Download ZIP · 离线包](https://github.com/shengtenghou4-star/gather-radar/releases/download/v0.9.0-rc.1/gather-radar-0.9.0-rc.1.zip) · [Feedback](https://github.com/shengtenghou4-star/gather-radar/issues)

**Which events still have open registration and fit your interests?** Sort a local list of announcements, see the points behind each suggestion and star a shortlist for the current session.

## Try it

Open **index.html**. Eight fictional events appear in the example. Select Tech and Online, then expand the top score. Compare the events under Date pending, Closed and Started. Choose Add event to create a local item. Both adding and importing switch to your local list. Examples have separate stars and preferences.

**Get template** creates a fictional JSON file. Change the entries locally and use **Import events**. The file must be a UTF-8 JSON array with 1–300 objects, up to 256 KiB. Only these five keys are accepted. Extra fields, including contact details, invalidate the entire import. Replacing your list clears its stars after confirmation.

```json
[
  {"title":"Paper garden","category":"craft","format":"venue","open":true,"start":"2030-06-01T11:00:00+02:00"},
  {"title":"Reading circle","category":"book","format":"online","open":true,"start":null}
]
```

- `title` is plain text, 1–96 UTF-16 code units. Avoid personal names and contact details.
- `category` is `book`, `craft`, `sport` or `tech`. `format` is `online` or `venue`.
- `open` must be a boolean. `start` accepts null or an ISO date and time with Z or an explicit UTC offset. Manual entry uses the browser's local time zone.

## Ranking

An event whose start has passed is classified as Started. Of the rest, closed registration takes precedence over missing date. Only open, dated, future events receive a score. The score gives 45 points for a matching topic, 30 for a matching format and 25, 18, 10 or 5 for starting within 24 hours, 72 hours, 7 days or later respectively. Any accepts every value for the selected preference. Ties use earlier time, then original order. This is a transparent preference rule. Availability is provided by the user and never checked against a live source. Export yields four counts across the current list, even when viewing favorites.

## 中文指南

打开 index.html，先试试「技术」和「线上」的组合。展开活动卡片中的推荐分，可查看主题、参与方式和临近程度三项得分。点星号收藏，切到「已收藏」查看。已开始、已停止报名和日期不明的活动单独归类。活动是否开放以输入数据为准。

可以直接添加活动，或下载虚构 JSON 模板批量修改。文件仅接受活动名、类别、参与方式、报名开关、开始时间五项，最多 300 条、256 KiB。时间可留空，文件中的非空时间须带时区，手工输入按浏览器当地时区解释。请使用有权处理的公告，勿把个人信息写进标题。

「导出」只统计当前清单中各状态的总数。收藏和清单在刷新后消失。如需长期使用，请保留自己制作的输入文件。应用没有接入社交账号、抓取、自动联系或个人画像功能。

## Build and test · 构建与测试

0.9.0-rc.1 · MIT · [Privacy](PRIVACY.md) · [Credits](NOTICES.md)

- Open the included HTML directly, or rebuild it with `python build.py` using Python 3.10+ and the standard library. The output includes content hashes. Serve the UTF-8 file unchanged.
- Run `node --test` using Node.js 22+. No package installation is required.
- Optional UI tests use an existing Python Playwright installation with Microsoft Edge. Run `python checks/browser.py`. The browser test uses fictional input only.
- Usage counts are optional and off by default. The page never sends them anywhere. The interface supports 简体中文 / 繁體中文 / English / 日本語 / 한국어 / Español / Français / Deutsch / Português / Русский / العربية.

双击 HTML 可离线使用。Python 标准库可重新构建，Node.js 可运行核心测试。浏览器验收脚本另需本机已有 Playwright 和 Edge。使用统计默认关闭。
